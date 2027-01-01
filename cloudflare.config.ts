import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "stragglers",
    compatibilityDate: "2026-12-31",
    domains: ["stragglers.anasalqoyyum.dev"],
    workersDev: false,
  },
});
