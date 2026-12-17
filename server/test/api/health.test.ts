import request from "supertest";
import { it, expect, describe } from "vitest";

import { app } from "../../app.ts";

it("expect status to be 200 and expect body to be 'ok'", async () => {
  const res = await request(app).get("/api/health");
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ status: "ok" });
});
