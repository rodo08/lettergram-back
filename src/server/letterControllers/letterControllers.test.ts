import type { NextFunction, Response } from "express";
import CustomError from "../../CustomError/CustomError";
import Letter from "../../database/models/letters";
import { getAllLetters } from "./letterControllers";

beforeEach(() => {
  jest.clearAllMocks();
});

const res: Partial<Response> = {
  status: jest.fn().mockReturnThis(),
  json: jest.fn(),
};

const next = jest.fn().mockReturnThis();

describe("Given a getAllLetters controller", () => {
  describe("When its receives a response", () => {
    test("Then it should call its method status with 200", async () => {
      const expectedStatus = 200;

      Letter.find = jest.fn();
      await getAllLetters(null, res as Response, null);

      expect(res.status).toHaveBeenLastCalledWith(expectedStatus);
    });

    describe("When it receives a response with an error", () => {
      test("Then it should call the next function with a customError", async () => {
        const customError = new CustomError(
          "",
          500,
          "Error during registration"
        );

        Letter.find = jest.fn().mockRejectedValue(customError);
        await getAllLetters(null, res as Response, next as NextFunction);

        expect(next).toHaveBeenCalledWith(customError);
      });
    });
  });
});
