// On Vercel, vercel.json routes /api/* to the backend service on the same domain.
const onVercel = Boolean(process.env.VERCEL);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  env: {
    // Empty means same origin. Locally the SSE stream goes straight to the backend.
    NEXT_PUBLIC_STREAM_ORIGIN: process.env.NEXT_PUBLIC_STREAM_ORIGIN ?? (onVercel ? "" : "http://127.0.0.1:8000"),
  },
  async rewrites() {
    if (onVercel) return [];
    const api = process.env.API_ORIGIN || "http://127.0.0.1:8000";
    return [{ source: "/api/:path*", destination: `${api}/api/:path*` }];
  },
};
export default nextConfig;
