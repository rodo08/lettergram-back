import { MongoMemoryServer } from "mongodb-memory-server";
import request from "supertest";
import mongoose from "mongoose";
import connectDatabase from "../../../database";
import Letter from "../../../database/models/letters";
import app from "../../app";
import letterMock from "../../../mocks/letterMock";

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

describe("Given a lettersRouter with a delete method and its letters/delete/:idLetter endpoint", () => {
  describe("When it receives a request with a letter ID", () => {
    test("Then it should a get a response with a status '200'", async () => {
      const expectedStatus = 200;

      await request(app)
        .delete(`/letters/delete/${letterMock._id}`)
        .expect(expectedStatus);
    });
  });

  describe("When it receives a request with and an internal server error is triggered", () => {
    test("Then it should return a '500' status with text 'tha letter isn't around'", async () => {
      const expectedStatus = 500;
      const errorMessage = { error: "tha letter isn't around" };

      Letter.findByIdAndDelete = jest.fn().mockRejectedValue(errorMessage);

      const response = await request(app)
        .delete(`/letters/delete/${letterMock._id}`)
        .expect(expectedStatus);

      expect(response.body).toStrictEqual(errorMessage);
    });
  });
});
