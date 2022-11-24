import type { Response } from "express";
import CustomError from "../../../CustomError/CustomError";
import { generalError, unknownEndpoint } from "./errors";

const res: Partial<Response> = {
  status: jest.fn().mockReturnThis(),
  json: jest.fn(),
};

describe("Given an errors middleware", () => {
  describe("And a generalError function", () => {
    describe("When it receives a response with a customError and a 500 status", () => {
      test("Then it should return the same status", () => {
        const error = new CustomError("", 500, "General error");

        const expectedStatus = 500;
        generalError(error, null, res as Response, null);
        expect(res.status).toHaveBeenCalledWith(expectedStatus);
      });
    });

    describe("When it receives a response with custom error and the public message 'General error'", () => {
      test("Then it should return the method json with the received message", () => {
        const error = new CustomError("", 300, "General error");
        const expectedMessage = "General error";

        generalError(error, null, res as Response, null);

        expect(res.json).toHaveBeenCalledWith({ error: expectedMessage });
      });
    });

    describe("When it receives a response  with customError and no status", () => {
      test("Then it should return the status 500", () => {
        const error = new Error("");

        const expectedStatus = 500;

        generalError(error as CustomError, null, res as Response, null);

        expect(res.status).toHaveBeenCalledWith(expectedStatus);

        expect(res.status).toHaveBeenCalledWith(expectedStatus);
      });
    });
  });
});

describe("And the fucntion unkknownEndpoint", () => {
  describe("When it receives a response", () => {
    test("Then it should return a response with method 404", () => {
      const expectedStatus = 404;
      unknownEndpoint(null, res as Response);
      expect(res.status).toHaveBeenCalledWith(expectedStatus);
    });
  });
});
