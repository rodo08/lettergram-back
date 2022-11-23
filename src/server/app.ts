import "../loadEnvironment.js";
import express from "express";
import morgan from "morgan";
import usersRouter from "./routers/userRouters.js";

const app = express();

app.disable("x-powered-by");

app.use(morgan("dev"));

app.use(express.json());

app.use("/users", usersRouter);

export default app;
