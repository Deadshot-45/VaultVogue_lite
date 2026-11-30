import fs from "node:fs";

// Load .env.prod if present
if (fs.existsSync(".env.prod") && typeof process.loadEnvFile === "function") {
  try {
    process.loadEnvFile(".env.prod");
  } catch {
    // ignore
  }
}

const rawApiUrl = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL;
let apiUrl = rawApiUrl ? rawApiUrl.trim() : "";
if (apiUrl && !/^https?:\/\//i.test(apiUrl)) {
  apiUrl = `https://${apiUrl}`;
}
const remotePatterns = [
  {
    protocol: "http",
    hostname: "localhost",
    port: "5000",
    pathname: "/**",
  },
  {
    protocol: "http",
    hostname: "127.0.0.1",
    port: "5000",
    pathname: "/**",
  },
  {
    protocol: "https",
    hostname: "vault-vogue-server.vercel.app",
    pathname: "/**",
  },
  {
    protocol: "https",
    hostname: "images.unsplash.com",
    pathname: "/**",
  },
  {
    protocol: "https",
    hostname: "res.cloudinary.com",
    pathname: "/**",
  },
  {
    protocol: "https",
    hostname: "firebasestorage.googleapis.com",
    pathname: "/**",
  },
  {
    protocol: "https",
    hostname: "**.googleusercontent.com",
    pathname: "/**",
  },
];

if (apiUrl) {
  try {
    const { protocol, hostname, port } = new URL(apiUrl);

    remotePatterns.push({
      protocol: protocol.replace(":", ""),
      hostname,
      port: port || undefined,
      pathname: "/**",
    });
  } catch {
    console.warn("Invalid NEXT_PUBLIC_API_URL for next/image remotePatterns");
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    API_URL: process.env.API_URL || process.env.NEXT_PUBLIC_API_URL,
    SITE_URL: process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL,
    FIREBASE_API_KEY:
      process.env.FIREBASE_API_KEY ||
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||
      process.env.VITE_FIREBASE_API_KEY,
    FIREBASE_AUTH_DOMAIN:
      process.env.FIREBASE_AUTH_DOMAIN ||
      process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ||
      process.env.VITE_FIREBASE_AUTH_DOMAIN,
    FIREBASE_PROJECT_ID:
      process.env.FIREBASE_PROJECT_ID ||
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ||
      process.env.VITE_FIREBASE_PROJECT_ID,
    FIREBASE_STORAGE_BUCKET:
      process.env.FIREBASE_STORAGE_BUCKET ||
      process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ||
      process.env.VITE_FIREBASE_STORAGE_BUCKET,
    FIREBASE_MESSAGING_SENDER_ID:
      process.env.FIREBASE_MESSAGING_SENDER_ID ||
      process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ||
      process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    FIREBASE_APP_ID:
      process.env.FIREBASE_APP_ID ||
      process.env.NEXT_PUBLIC_FIREBASE_APP_ID ||
      process.env.VITE_FIREBASE_APP_ID,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 86400,
    remotePatterns,
    dangerouslyAllowLocalIP: true,
  },
  allowedDevOrigins: ["192.168.6.167", "192.168.6.151", "10.20.18.21"],
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "@tabler/icons-react",
      "react-icons",
    ],
  },
};

export default nextConfig;
