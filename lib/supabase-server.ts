export class SupabaseConfigMissingError extends Error {
  constructor() {
    super("Supabase is not configured.");
    this.name = "SupabaseConfigMissingError";
  }
}

export function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) throw new SupabaseConfigMissingError();
  return { url, publishableKey };
}

export function supabaseHeaders(publishableKey: string, prefer?: string) {
  return {
    apikey: publishableKey,
    accept: "application/json",
    ...(prefer ? { Prefer: prefer } : {}),
  };
}
