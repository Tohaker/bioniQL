import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    name: "E2E",
    globalSetup: "./tests/setup.ts",
    include: ["tests/**/*.test.ts"],
  },
  resolve: {
    // Match Yoga's Node-resolved GraphQL module so GraphQLError identity is shared.
    alias: [
      {
        find: /^graphql$/,
        replacement: fileURLToPath(import.meta.resolve("graphql")),
      },
    ],
  },
});
