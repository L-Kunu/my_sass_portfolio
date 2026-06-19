import { defineConfig } from "vite";
import { NodePackageImporter } from "sass-embedded";
import purgeCssPlugin from "vite-plugin-purgecss-updated-v5";

export default defineConfig({
  css: {
    preprocessorOptions: {
      scss: {
        api: "modern-compiler",
        importers: [new NodePackageImporter()],
      },
    },
  },
  plugins: [
    purgeCssPlugin({
      content: ["./*.html", "./bertaStyles/**/*.js"],
    }),
  ],
});
