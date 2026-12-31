import type { Config } from "jest";
import nextJest from "next/jest.js";

const createJestConfig = nextJest({ dir: "./" });

const config: Config = {
  testEnvironment: "jsdom",
  // Keep memory use down so WSL doesn't kill test workers.
  maxWorkers: "50%",
  workerIdleMemoryLimit: "512MB",
  setupFiles: [], // leave empty, real setup goes below
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1", // matches your tsconfig path alias
  },
  collectCoverageFrom: [
    "src/**/*.{ts,tsx}",
    "!src/**/*.d.ts",
    "!src/app/**/layout.tsx",
    "!src/**/index.ts",
  ],
  coverageProvider: "v8",
};

export default createJestConfig(config);
