import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import basicSsl from "@vitejs/plugin-basic-ssl";

// Plain Vite + React + Tailwind. NO PWA / service worker / cache-version — this is a
// local-network demo reached from a phone on the same Wi-Fi (see README). `host: true`
// exposes the dev/preview server on the LAN. Set HTTPS=1 (pnpm dev:https) to serve over
// a self-signed cert so the live camera works on the phone (iOS needs a secure context).
const useHttps = process.env.HTTPS === "1";

export default defineConfig({
  plugins: [react(), tailwindcss(), ...(useHttps ? [basicSsl()] : [])],
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
});
