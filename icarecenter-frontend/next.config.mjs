import path from "node:path";
import nextEnv from "@next/env";

const { loadEnvConfig } = nextEnv;

const projectDirectory = process.cwd();

// Keep local workspaces that still store the legacy root .env working while
// deployment configuration moves to Next.js' NEXT_PUBLIC_* names.
loadEnvConfig(
  path.resolve(projectDirectory, ".."),
  process.env.NODE_ENV !== "production",
  undefined,
  true
);

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), geolocation=(), microphone=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains; preload",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
      process.env.VITE_SUPABASE_PUBLISHABLE_KEY,
    NEXT_PUBLIC_SUPABASE_URL:
      process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.VITE_SUPABASE_URL,
  },
  headers() {
    return [{ headers: securityHeaders, source: "/(.*)" }];
  },
  reactStrictMode: true,
  turbopack: { root: process.cwd() },
};

export default nextConfig;
