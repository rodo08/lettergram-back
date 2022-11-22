import "./loadEnvironment.js";
import debugCreator from "debug";
import environment from "./loadEnvironment.js";
import startServer from "./server/startServer.js";
import app from "./server/app.js";
import chalk from "chalk";
import connectDatabase from "./database/index.js";

const debug = debugCreator("users:server");
const { port, mongoDbUrl } = environment;

try {
  await startServer(app, Number(port));
  debug(chalk.magenta("Start server"));
  await connectDatabase(mongoDbUrl);
  debug(chalk.blue("Connect data base"));
} catch (error: unknown) {
  debug(`Error connecting to the database ${(error as Error).message}
`);
}
