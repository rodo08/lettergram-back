import "../../../loadEnvironment.js";
import type { Response, Request, NextFunction } from "express";
import CustomError from "../../CustomError/CustomError";
import User from "../../database/models/Users";
import bcrypt from "bcryptjs";
import type { RegisterData } from "../../types/types";

export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { username, password, email } = req.body as RegisterData;

  try {
    const passwordHashed = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      username,
      email,
      password: passwordHashed,
    });

    res.status(201).json({ message: `User ${newUser.username} created` });
  } catch (error: unknown) {
    const customError = new CustomError(
      (error as Error).message,
      500,
      "Error during registration"
    );

    next(customError);
  }
};
