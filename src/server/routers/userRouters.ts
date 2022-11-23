import express from "express";
import { validate } from "express-validation";
import { registerUser } from "../controllers/usersControllers.js";
import userRegisterSchema from "../Schema/userRegisterDataSchema.js";

const usersRouter = express.Router();

usersRouter.post(
  "/signup",
  validate(userRegisterSchema, {}, { abortEarly: false }),
  registerUser
);

export default usersRouter;
