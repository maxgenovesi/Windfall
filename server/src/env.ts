const required = [
  "DATABASE_URL",
  "DIRECT_URL",
  "SUPABASE_URL",
  "SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "SUPABASE_JWKS_URL"
] as const;

type RequiredKey = (typeof required)[number];

function read(key: RequiredKey): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required env var: ${key}. Copy server/.env.example to server/.env and fill it in.`);
  }
  return value;
}

export const env = {
  DATABASE_URL: read("DATABASE_URL"),
  DIRECT_URL: read("DIRECT_URL"),
  SUPABASE_URL: read("SUPABASE_URL"),
  SUPABASE_JWKS_URL: read("SUPABASE_JWKS_URL"),
  SUPABASE_ANON_KEY: read("SUPABASE_ANON_KEY"),
  SUPABASE_SERVICE_ROLE_KEY: read("SUPABASE_SERVICE_ROLE_KEY"),
  PORT: Number(process.env.PORT ?? 4000),
};
