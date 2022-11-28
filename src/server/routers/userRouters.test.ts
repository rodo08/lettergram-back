import "../../loadEnvironment.js";
import request from "supertest";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import connectDatabase from "../../database";
import User from "../../database/models/Users.js";
import app from "../app";

let server: MongoMemoryServer;

beforeAll(async () => {
  server = await MongoMemoryServer.create();
  await connectDatabase(server.getUri());
});

beforeEach(async () => {
  await User.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
  await server.stop();
});

const registeredUser = {
  username: "rodrigo",
  password: "123456",
  email: "rod@rigo.com",
};

describe("Given a POST /users/register endpoint", () => {
  describe("When it receives a request with username 'rodrigo' password '1234' and email 'rod@rigo.com'", () => {
    test("Then it should respond with a response status 201, and the new user 'rodrigo'", async () => {
      const expectedStatus = 201;

      const response = await request(app)
        .post("/users/signup/")
        .send(registeredUser)
        .expect(expectedStatus);

      expect(response.body).toHaveProperty(
        "message",
        `User ${registeredUser.username} created`
      );
    });
  });

  describe("When it receives a request username 'rodrigo' and this username exists in the database ", () => {
    test("Then it should respond with a response status 500, and the message 'General Error'", async () => {
      const expectedStatus = 500;

      await User.create(registeredUser);

      const response = await request(app)
        .post("/users/signup")
        .send(registeredUser)
        .expect(expectedStatus);

      expect(response.body).toHaveProperty(
        "error",
        "Error during registration"
      );
    });
  });

  describe("When it receives a request with origin no valid", () => {
    test("Then it should response with an error status 500, ", async () => {
      const response = await request(app)
        .get("/users/login")
        .set("Origin", "http://lettergram.com")
        .expect(500);

      expect(response.body).toHaveProperty("error");
    });
  });
});
