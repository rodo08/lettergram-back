import "../../loadEnvironment";
import type { NextFunction, Request, Response } from "express";
import CustomError from "../../CustomError/CustomError.js";
import Letter from "../../database/models/letters.js";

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

export const getLettersById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { idLetter } = req.params;
    const letter = await Letter.findById(idLetter);
    res.status(200).json({ letter });
  } catch (error: unknown) {
    const throwError = new CustomError(
      (error as Error).message,
      500,
      "letter is gone!"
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
    const { token } = req.query;

    if (token !== process.env.TOKEN) {
      res.status(498).json({ message: "Letter Token invalid" });
      return;
    }

    const letter = await Letter.findByIdAndDelete(idLetter);
    res.status(204).json({ letter });
  } catch (error: unknown) {
    const throwError = new CustomError(
      (error as Error).message,
      500,
      "Letter is gone!"
    );
    next(throwError);
  }
};
