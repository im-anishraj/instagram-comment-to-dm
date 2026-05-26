import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: 3003,
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      $magicBackgrounds: fileURLToPath(
        new URL("./src/assets/magicBackgrounds", import.meta.url),
      ),
    },
  },
  plugins: [tailwindcss(), tanstackStart(), nitro(), viteReact()],
});
