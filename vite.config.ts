import { defineConfig as lovableDefineConfig } from "@lovable.dev/vite-tanstack-config";
import { defineConfig } from "vite";

export default defineConfig(async (env) => {
  const config = await lovableDefineConfig({
    nitro: { preset: "netlify" },
    tanstackStart: {
      server: { entry: "server" },
    },
  })(env);

  config.plugins = (config.plugins ?? []).filter(
    (p) =>
      !(typeof p === "object" && p !== null && "name" in p && p.name === "vite-tsconfig-paths"),
  );

  config.resolve = { ...config.resolve, tsconfigPaths: true };

  return config;
});
