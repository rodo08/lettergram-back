import "../../loadEnvironment.js";
import type { NextFunction, Request, Response } from "express";
import CustomError from "../../CustomError/CustomError.js";
import Letter from "../../database/models/letters.js";
import type {
  LetterCustomRequest,
  LetterStructure,
} from "../../types/types.js";

export const getLetterById = async (
  req: LetterCustomRequest,
  res: Response,
  next: NextFunction
) => {
  const { letterId } = req.params;

  try {
    const letter = await Letter.findById(letterId);

    if (!letter) {
      const error = new CustomError(
        "No Letter found",
        204,
        "Sorry, could't find that letter"
      );
      next(error);
    }

    res.status(200).json({ letter });
  } catch {
    const customError = new CustomError(
      "Database doesn't work, try again later",
      500,
      "Database doesn't work, try again later"
    );
    next(customError);
  }
};

export const getAllLetters = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const letters = await Letter.find();
    res.status(200).json({ letters });
  } catch (error: unknown) {
    const throwError = new CustomError(
      (error as Error).message,
      500,
      "There's no letters around"
    );
    next(throwError);
  }
};

export const deleteLetterById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { idLetter } = req.params;

    const letter = await Letter.findByIdAndDelete(idLetter);
    res.status(200).json({ letter });
  } catch (error: unknown) {
    const throwError = new CustomError(
      (error as Error).message,
      500,
      "tha letter isn't around"
    );
    next(throwError);
  }
};

export const createLetter = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { title, description, image, location } = req.body as LetterStructure;
    const newLetter = await Letter.create({
      title,
      description,
      image,
      location,
    });

    res.status(201).json(newLetter);
  } catch (error: unknown) {
    const customError = new CustomError(
      (error as Error).message,
      404,
      "we couldn't create that letter"
    );
    next(customError);
  }
};
