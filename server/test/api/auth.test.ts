import request from "supertest";
import { it, expect, describe } from "vitest";

import { app } from "../../app.ts";

it("expect status to be 201 and expect body to not have passwordHash", async () => {
  const res = await request(app).post("/api/auth/register").send({
    fullName: "hosni",
    email: "hosni@test.com",
    password: "12345678",
    role: "student",
  });
  expect(res.status).toBe(201);
  expect(res.body.user.passwordHash).toBeUndefined();
});

it("expect that you cant enter a short password", async () => {
  const res = await request(app).post("/api/auth/register").send({
    fullName: "hosni",
    email: "hosni@test.com",
    password: "wdc",
    role: "student",
  });
  expect(res.status).toBe(400);
});

it("expect that you cant enter a used email", async () => {
  const res = await request(app).post("/api/auth/register").send({
    fullName: "hosni",
    email: "hosni@test.com",
    password: "12345678",
    role: "student",
  });

  const res2 = await request(app).post("/api/auth/register").send({
    fullName: "hosni",
    email: "hosni@test.com",
    password: "1xsdc2345678",
    role: "student",
  });

  expect(res2.status).toBe(409);
});

it("expect that you need the same password to login and that the header is set-cookie", async () => {
  const res = await request(app).post("/api/auth/register").send({
    fullName: "hosni",
    email: "hosni@test.com",
    password: "1xsdc2345678",
    role: "student",
  });

  const res2 = await request(app).post("/api/auth/login").send({
    email: "hosni@test.com",
    password: "1xsdc2345678",
  });

  expect(res2.status).toBe(200);
  expect(res2.headers["set-cookie"]).toBeDefined()
});

it("expect that you cant enter the wrong to login", async () => {
  const res = await request(app).post("/api/auth/register").send({
    fullName: "hosni",
    email: "hosni@test.com",
    password: "1xsdc2345678",
    role: "student",
  });

  const res2 = await request(app).post("/api/auth/login").send({
    email: "hosni@test.com",
    password: "notTheSamePassword",
  });

  expect(res2.status).toBe(401);
});

it("expect that you cant get me with out login in", async () => {
  const res = await request(app).get("/api/auth/me");

  expect(res.status).toBe(401);
});

