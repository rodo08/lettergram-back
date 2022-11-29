import express from "express";
import { getAllLetters } from "../../letterControllers/letterControllers.js";

const lettersRouter = express.Router();

lettersRouter.get("/list", getAllLetters);

export default lettersRouter;
