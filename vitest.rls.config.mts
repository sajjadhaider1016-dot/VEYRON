import { defineConfig } from "vitest/config";
import { loadEnv } from "vite";

/** Row Level Security tests run against a local Supabase instance (see TESTING.md). */
export default defineConfig(({ mode }) => ({
  test: {
    include: ["tests/rls/**/*.test.ts"],
    environment: "node",
    env: { ...loadEnv(mode, process.cwd(), ""), ...loadEnv("test", process.cwd(), "") },
    fileParallelism: false,
    testTimeout: 20_000,
  },
}));
