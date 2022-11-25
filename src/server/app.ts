import "../loadEnvironment.js";
import express from "express";
import morgan from "morgan";
import usersRouter from "./routers/userRouters.js";
import { generalError, unknownEndpoint } from "./middlewares/errors/errors.js";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: [
      "https://rodrigo-rosales-final-project-202209.netlify.app/",
      "http://localhost:4000",
      "http://localhost:3000",
    ],
  })
);

app.disable("x-powered-by");

app.use(morgan("dev"));

app.use(express.json());

app.use("/users", usersRouter);

app.use(unknownEndpoint);

app.use(generalError);

export default app;
