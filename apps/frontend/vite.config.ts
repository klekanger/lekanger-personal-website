import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { consentManifest } from "c15t/tanstack-start/build";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import { CONSENT_BACKEND_URL } from "./src/lib/consentBackend";

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  // react-tweet ships CSS modules; Node's ESM loader can't import ".css", so it
  // must be bundled by Vite instead of externalized for SSR.
  ssr: { noExternal: ["react-tweet"] },
  server: {
    allowedHosts: [".ngrok-free.app"],
  },
  plugins: [
    devtools(),
    nitro({
      traceDeps: ["react"],
      rollupConfig: { external: [/^@sentry\//] },
      serverDir: "server",
      routeRules: {
        "/": { isr: { expiration: 3600, allowQuery: [] } },
        "/page/**": { isr: { expiration: 3600, allowQuery: [] } },
        "/project/**": { isr: { expiration: 3600, allowQuery: [] } },
        "/blog-page/**": {
          isr: { expiration: 3600, allowQuery: ["page"], passQuery: true },
        },
        "/showcase/**": {
          isr: { expiration: 3600, allowQuery: ["page"], passQuery: true },
        },
        "/sitemap.xml": {
          isr: { expiration: 3600, allowQuery: [] },
        },
      },
      vercel: {
        config: { bypassToken: process.env.VERCEL_BYPASS_TOKEN, version: 3 },
      },
    }),
    tailwindcss(),
    consentManifest({ backendURL: CONSENT_BACKEND_URL }),
    tanstackStart(),
    viteReact(),
  ],
});

export default config;
