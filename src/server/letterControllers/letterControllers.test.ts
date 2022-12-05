import type { NextFunction, Request, Response } from "express";
import CustomError from "../../CustomError/CustomError";
import Letter from "../../database/models/letters";
import letterMock from "../../mocks/letterMock";
import {
  createLetter,
  deleteLetterById,
  getAllLetters,
} from "./letterControllers";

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

describe("Given a deleteLetterById controller", () => {
  describe("When it receives a response", () => {
    test("Then it should call the method along with a 200 status", async () => {
      const expectedStatus = 200;
      const mockedId = letterMock._id;

      const req: Partial<Request> = {
        params: {
          letterId: mockedId,
        },
      };
      Letter.findByIdAndDelete = jest.fn().mockReturnValue(mockedId);

      await deleteLetterById(req as Request, res as Response, null);

      expect(res.status).toHaveBeenCalledWith(expectedStatus);
    });

    describe("When it receives an error in the response", () => {
      test("Then it should 'next' function with a customError", async () => {
        const customError = new CustomError("", 500, "letter is gone!");

        const req: Partial<Request> = {
          params: {},
        };

        Letter.findByIdAndDelete = jest.fn().mockRejectedValue(customError);
        await deleteLetterById(
          req as Request,
          res as Response,
          next as NextFunction
        );

        expect(next).toHaveBeenCalledWith(customError);
      });
    });
  });
});

describe("Given a createLetter controller", () => {
  describe("When it receives a request with several requiered parameters", () => {
    test("Then it should call the create method with a 201 status", async () => {
      const status = 201;
      const letter = letterMock;

      const req: Partial<Request> = {
        body: letter,
      };

      Letter.create = jest.fn().mockResolvedValue(letter);

      await createLetter(req as Request, res as Response, next as NextFunction);

      expect(res.status).toHaveBeenCalledWith(status);
    });
  });

  describe("When it receives a request with an error", () => {
    test("Then it should call next function with a custom error", async () => {
      const customError = new CustomError("", 500, "letter is gone!");

      const req: Partial<Request> = {
        body: {},
      };

      Letter.create = jest.fn().mockRejectedValue(customError);

      await createLetter(req as Request, res as Response, next as NextFunction);

      expect(next).toBeCalled();
    });
  });
});
