import { getSupabaseConfig, SupabaseConfigMissingError, supabaseHeaders } from "../../../lib/supabase-server";

type RequestedLine = { id: unknown; option?: unknown; quantity: unknown };
type DatabaseItem = {
  id: string;
  name: string;
  price: number;
  category: string;
  options: string[] | null;
  per_person: boolean;
};

export async function POST(request: Request) {
  let config: ReturnType<typeof getSupabaseConfig>;
  try {
    config = getSupabaseConfig();
  } catch (error) {
    if (error instanceof SupabaseConfigMissingError) {
      return Response.json({ error: "Supabase is not configured yet." }, { status: 503 });
    }
    return Response.json({ error: "Unable to place this order." }, { status: 500 });
  }

  let requested: RequestedLine[];
  try {
    const body = await request.json() as { items?: unknown };
    if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 32) {
      return Response.json({ error: "Add at least one menu item before placing an order." }, { status: 400 });
    }
    requested = body.items as RequestedLine[];
  } catch {
    return Response.json({ error: "The order details were not valid." }, { status: 400 });
  }

  const normalized = new Map<string, { id: string; option?: string; quantity: number }>();
  for (const line of requested) {
    if (typeof line.id !== "string" || !/^[a-z0-9-]+$/.test(line.id)) {
      return Response.json({ error: "One of the selected menu items is not valid." }, { status: 400 });
    }
    if (!Number.isInteger(line.quantity) || Number(line.quantity) < 1 || Number(line.quantity) > 50) {
      return Response.json({ error: "Item quantities must be between 1 and 50." }, { status: 400 });
    }
    if (line.option !== undefined && typeof line.option !== "string") {
      return Response.json({ error: "One of the selected options is not valid." }, { status: 400 });
    }

    const option = line.option as string | undefined;
    const key = `${line.id}::${option ?? ""}`;
    const previous = normalized.get(key);
    const quantity = (previous?.quantity ?? 0) + Number(line.quantity);
    if (quantity > 50) return Response.json({ error: "Item quantities cannot exceed 50." }, { status: 400 });
    normalized.set(key, { id: line.id, option, quantity });
  }

  const ids = [...new Set([...normalized.values()].map((line) => line.id))];
  const itemQuery = new URLSearchParams({
    select: "id,name,price,category,options,per_person",
    id: `in.(${ids.join(",")})`,
    is_active: "eq.true",
  });

  try {
    const itemResponse = await fetch(`${config.url}/rest/v1/items?${itemQuery}`, {
      headers: supabaseHeaders(config.publishableKey),
      cache: "no-store",
    });
    if (!itemResponse.ok) {
      console.error("Supabase order validation failed with status", itemResponse.status);
      return Response.json({ error: "The menu could not be checked. Please try again." }, { status: 502 });
    }

    const databaseItems = await itemResponse.json() as DatabaseItem[];
    const itemById = new Map(databaseItems.map((item) => [item.id, item]));
    if (ids.some((id) => !itemById.has(id))) {
      return Response.json({ error: "One of the selected items is no longer available." }, { status: 400 });
    }

    const orderLines = [...normalized.values()].map((line) => {
      const item = itemById.get(line.id)!;
      const options = item.options ?? [];
      if (options.length && (!line.option || !options.includes(line.option))) {
        throw new Error("INVALID_OPTION");
      }
      if (!options.length && line.option) throw new Error("INVALID_OPTION");

      return {
        item_id: item.id,
        name: item.name,
        category: item.category,
        price: item.price,
        quantity: line.quantity,
        option: line.option ?? null,
        per_person: item.per_person,
      };
    });
    const subtotal = orderLines.reduce((sum, line) => sum + line.price * line.quantity, 0);
    const orderId = crypto.randomUUID();

    const insertResponse = await fetch(`${config.url}/rest/v1/orders`, {
      method: "POST",
      headers: {
        ...supabaseHeaders(config.publishableKey, "return=minimal"),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: orderId,
        items: orderLines,
        subtotal,
        currency: "PHP",
        status: "pending",
      }),
      cache: "no-store",
    });

    if (!insertResponse.ok) {
      console.error("Supabase order insert failed with status", insertResponse.status);
      return Response.json({ error: "The order could not be saved. Please try again." }, { status: 502 });
    }

    return Response.json({ orderId, subtotal }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_OPTION") {
      return Response.json({ error: "One of the selected menu options is not available." }, { status: 400 });
    }
    console.error("Supabase order request failed", error);
    return Response.json({ error: "Could not place the order." }, { status: 502 });
  }
}
