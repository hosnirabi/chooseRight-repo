import mongoose from "mongoose";
import { beforeAll, beforeEach, afterAll } from "vitest";
import { config } from "../config.ts";

beforeAll(async () => {
  await mongoose.connect(config.MONGODB_URI);
});

beforeEach(async () => {
  const collections = await mongoose.connection.db!.collections();
  for (const collection of collections) {
    await collection.deleteMany({});
  }
});

afterAll(async () => {
  await mongoose.disconnect();
});