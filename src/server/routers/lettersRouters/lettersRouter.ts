import express from "express";
import {
  createLetter,
  deleteLetterById,
  getAllLetters,
  getLetterById,
} from "../../letterControllers/letterControllers.js";

const lettersRouter = express.Router();

lettersRouter.get("/letter/:letterId", getLetterById);

lettersRouter.get("/list", getAllLetters);

lettersRouter.delete("/delete/:idLetter", deleteLetterById);

lettersRouter.post("/create", createLetter);
export default lettersRouter;
