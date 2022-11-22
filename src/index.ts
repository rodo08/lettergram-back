import environment from "./loadEnvironment.js";
import debugCreator from "debug";
import startServer from "./server/startServer.js";
import app from "./server/app.js";
import chalk from "chalk";

const debug = debugCreator("users:server");
const { port } = environment;

try {
  await startServer(app, +port);
  debug(chalk.magenta("Start server"));
} catch (error: unknown) {
  debug(`Error connecting to the database ${(error as Error).message}
`);
}
