import "../../loadEnvironment";
import bcrypt from "bcryptjs";
import type { Response, Request, NextFunction } from "express";
import mongoose from "mongoose";
import User from "../../database/models/Users.js";
import type { RegisterData } from "../../types/types.js";
import { registerUser } from "./usersControllers.js";

beforeEach(() => {
  jest.clearAllMocks();
});

const res: Partial<Response> = {
  status: jest.fn().mockReturnThis(),
  json: jest.fn(),
};

const next = jest.fn();

describe("Given a controller 'registerUser'", () => {
  describe("When it receives a request with the username 'rodo', the password '1234' and the email 'ro@do.com'", () => {
    test("Then a status 201 should be received along the new user's data", async () => {
      const expectedStatus = 201;
      const registerUserData: RegisterData = {
        username: "rodo",
        password: "1234",
        email: "ro@do.com",
      };

      const req: Partial<Request> = {
        body: registerUserData,
      };

      const userId = new mongoose.Types.ObjectId();

      bcrypt.hash = jest.fn().mockResolvedValue(registerUserData.password);
      User.create = jest.fn().mockResolvedValue({
        ...registerUserData,
        _id: userId,
      });

      const expectedMessage = {
        message: "User rodo created",
      };

      await registerUser(req as Request, res as Response, null);

      expect(res.status).toHaveBeenCalledWith(expectedStatus);
      expect(res.json).toHaveBeenCalledWith(expectedMessage);
    });

    describe("When it receives a request with the username 'rodrigo', password '1234' and email 'rod@drigo.com' which are already in the database", () => {
      test("Then it should call the next function with a CustomError", async () => {
        const registerUserData: RegisterData = {
          username: "rodrigo",
          password: "1234",
          email: "rod@drigo.com",
        };
        const req: Partial<Request> = {
          body: registerUserData,
        };
        const error = new Error("");
        User.create = jest.fn().mockRejectedValue(error);

        await registerUser(
          req as Request,
          res as Response,
          next as NextFunction
        );
        expect(next).toBeCalledWith(error);
      });
    });
  });
});
