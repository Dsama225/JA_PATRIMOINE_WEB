import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

/** Vite's default (5173) is often inside a Windows excluded TCP range → EACCES. */
const WINDOWS_VITE_FALLBACK_PORT = 53173;

function resolveDevPort(): number {
  let raw = process.env.PORT;
  if (!raw) {
    raw =
      process.platform === "win32"
        ? String(WINDOWS_VITE_FALLBACK_PORT)
        : "5173";
  }
  let port = Number(raw);
  if (Number.isNaN(port) || port <= 0) {
    throw new Error(`Invalid PORT value: "${raw}"`);
  }
  if (process.platform === "win32" && port === 5173) {
    console.warn(
      `[vite] PORT=5173 is not bindable on this Windows host (EACCES). Using ${WINDOWS_VITE_FALLBACK_PORT} instead.`,
    );
    port = WINDOWS_VITE_FALLBACK_PORT;
  }
  return port;
}

const port = resolveDevPort();

const basePath = process.env.BASE_PATH ?? "/";

// Replit needs all interfaces; on Windows, binding 0.0.0.0 often causes EACCES locally.
const devServerHost =
  process.env.VITE_DEV_HOST ??
  (process.env.REPL_ID !== undefined ? "0.0.0.0" : "127.0.0.1");

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, ".."),
            }),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "..", "..", "attached_assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    port,
    strictPort: false,
    host: devServerHost,
    allowedHosts: true,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
  preview: {
    port,
    strictPort: false,
    host: devServerHost,
    allowedHosts: true,
  },
});
