import express from "express";
import {
  createLetter,
  deleteLetterById,
  getAllLetters,
} from "../../letterControllers/letterControllers.js";

const lettersRouter = express.Router();

lettersRouter.get("/list", getAllLetters);

lettersRouter.delete("/delete/:idLetter", deleteLetterById);

lettersRouter.post("/create", createLetter);
export default lettersRouter;
