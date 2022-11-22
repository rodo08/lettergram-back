import type { Response } from "express";
import CustomError from "../../../CustomError/CustomError";
import { generalError } from "./errors";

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
  });
});
