import { MongoMemoryServer } from "mongodb-memory-server";
import request from "supertest";
import mongoose from "mongoose";
import connectDatabase from "../../../database";
import Letter from "../../../database/models/letters";
import app from "../../app";

let server: MongoMemoryServer;

beforeAll(async () => {
  server = await MongoMemoryServer.create();
  await connectDatabase(server.getUri());
});

beforeEach(async () => {
  await Letter.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
  await server.stop();
});

describe(" Given a lettersRouter with method GET and /letters/list endpoint", () => {
  describe("When it receives a request with an empty body", () => {
    test("Then it should respond with a 200 status", async () => {
      const status = 200;
      const expectedProperty = "letters";

      const response = await request(app).get("/letters/list").expect(status);

      expect(response.body).toHaveProperty(expectedProperty);
    });
  });

  describe("When it receives a request with empty data base", () => {
    test("Then it should respond with a 200 status and an object with property 'letters' that has an array of empty letters", async () => {
      const status = 200;

      Letter.find = jest.fn().mockReturnValue(null);

      const response = await request(app).get("/letters/list").expect(status);

      expect(response.body).toStrictEqual({ letters: null });
    });
  });

  describe("When it receives a request and an internal server error happens", () => {
    test("Then it should return a 500 status", async () => {
      const status = 500;
      const errorMessage = { error: "There's no letters around" };

      Letter.find = jest.fn().mockRejectedValue(errorMessage);

      const response = await request(app).get("/letters/list").expect(status);

      expect(response.body).toStrictEqual(errorMessage);
    });
  });
});
