import { getSupabaseConfig, SupabaseConfigMissingError, supabaseHeaders } from "../../../lib/supabase-server";

export const dynamic = "force-dynamic";

export async function GET() {
  let config: ReturnType<typeof getSupabaseConfig>;
  try {
    config = getSupabaseConfig();
  } catch (error) {
    if (error instanceof SupabaseConfigMissingError) {
      return Response.json({ error: "Supabase is not configured yet." }, { status: 503 });
    }
    return Response.json({ error: "Unable to load the menu." }, { status: 500 });
  }

  const query = new URLSearchParams({
    select: "id,name,price,description,category,image_url,image_position,promo_price,options,per_person,visual_type,sort_order",
    is_active: "eq.true",
    order: "sort_order.asc",
  });

  try {
    const response = await fetch(`${config.url}/rest/v1/items?${query}`, {
      headers: supabaseHeaders(config.publishableKey),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Supabase item query failed with status", response.status);
      return Response.json({ error: "Menu items could not be loaded. The database setup may not be complete." }, { status: 502 });
    }

    const items = await response.json();
    return Response.json({ items }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Supabase item query failed", error);
    return Response.json({ error: "Could not connect to the menu database." }, { status: 502 });
  }
}
