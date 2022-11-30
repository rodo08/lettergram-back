import "../loadEnvironment.js";
import express from "express";
import morgan from "morgan";
import usersRouter from "./routers/userRouters.js";
import { generalError, unknownEndpoint } from "./middlewares/errors/errors.js";
import cors from "cors";
import corsOptions from "../cors/corsOptions.js";
import lettersRouter from "./routers/lettersRouters/lettersRouter.js";

const app = express();

app.disable("x-powered-by");

app.use(cors(corsOptions));

app.use(morgan("dev"));

app.use(express.json());

app.use("/users", usersRouter);

app.use("/letters", lettersRouter);

app.use(unknownEndpoint);

app.use(generalError);

export default app;
