import request from "supertest";
import { it, expect, describe } from "vitest";

import { app } from "../../app.ts";

it("expect that teacher can create a quiz", async () => {
  const agent = request.agent(app);

  const res = await agent.post("/api/auth/register").send({
    fullName: "hosni",
    email: "hhosni@test.com",
    password: "1xsdc2345678",
    role: "teacher",
  });

  const res2 = await agent.post("/api/auth/login").send({
    email: "hhosni@test.com",
    password: "1xsdc2345678",
  });

  const res3 = await agent.post("/api/quizzes/").send({
    title: "Capitals of Europe",
    description: "Guess the capital city of each country",
    topic: "geography",
    timeLimitMin: 10,
  });

  expect(res3.status).toBe(201);
});

it("expect that teacher cant create a quiz with one letter title", async () => {
  const agent = request.agent(app);

  const res = await agent.post("/api/auth/register").send({
    fullName: "hosni",
    email: "hhosni@test.com",
    password: "1xsdc2345678",
    role: "teacher",
  });

  const res2 = await agent.post("/api/auth/login").send({
    email: "hhosni@test.com",
    password: "1xsdc2345678",
  });

  const res3 = await agent.post("/api/quizzes/").send({
    title: "a",
    description: "Guess the capital city of each country",
    topic: "geography",
    timeLimitMin: 10,
  });

  expect(res3.status).toBe(400);
});

it("expect that you cant create a quiz with out login in", async () => {
  const res3 = await request(app).post("/api/quizzes/").send({
    title: "aaaaaaaaaaaaaaaaaa",
    description: "Guess the capital city of each country",
    topic: "geography",
    timeLimitMin: 10,
  });

  expect(res3.status).toBe(401);
});

it("expect that student cant create a quiz", async () => {
  const agent = request.agent(app);

  const res = await agent.post("/api/auth/register").send({
    fullName: "hosni",
    email: "hhosni@test.com",
    password: "1xsdc2345678",
    role: "student",
  });

  const res2 = await agent.post("/api/auth/login").send({
    email: "hhosni@test.com",
    password: "1xsdc2345678",
  });

  const res3 = await agent.post("/api/quizzes/").send({
    title: "Capitals of Europe",
    description: "Guess the capital city of each country",
    topic: "geography",
    timeLimitMin: 10,
  });

  expect(res3.status).toBe(403);
});

it("expect that you cant get a quiz that doesnt exists", async () => {
  const res3 = await request(app).get("/api/quizzes/anIdThatDoesntExists");
  expect(res3.status).toBe(404);
});