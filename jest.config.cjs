/** @type {import('ts-jest').JestConfigWithTsJest} */

module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  testMatch: ["**/src/**/*.test.ts"],
  collectCoverageFrom: [
    "src/**/*.ts",
    "!src/index.ts",
    "!src/loadEnvironment.ts",
    "!src/server/startServer.ts",
    "!src/database/index.ts",
  ],
  resolver: "jest-ts-webcompat-resolver",
};
