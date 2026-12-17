import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    env: {
      NODE_ENV: "test",
      PORT: "3001",
      MONGODB_URI: "mongodb://127.0.0.1:27017/chooseRight-test",
      JWT_SECRET: "test_secret_that_is_at_least_32_characters_long",
    },
    setupFiles: ["./test/setup.ts"],
    fileParallelism: false,
  },
});