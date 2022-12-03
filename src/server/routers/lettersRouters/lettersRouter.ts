import express from "express";
import {
  deleteLetterById,
  getAllLetters,
} from "../../letterControllers/letterControllers.js";

const lettersRouter = express.Router();

lettersRouter.get("/list", getAllLetters);

lettersRouter.delete("/delete/:idLetter", deleteLetterById);

export default lettersRouter;
