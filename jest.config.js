export const preset = "ts-jest";
export const testEnvironment = "node";
export const roots = ["<rootDir>/src", "<rootDir>/tests"];
export const testMatch = ["**/__tests__/**/*.ts", "**/?(*.)+(spec|test).ts"];
export const transform = {
    "^.+\\.ts$": "ts-jest"
};
export const collectCoverageFrom = [
    "src/**/*.ts",
    "!src/**/*.d.ts",
    "!src/**/*.interface.ts",
    "!src/**/*.schema.ts",
    "!src/**/index.ts"
];
export const coverageDirectory = "coverage";
export const coverageReporters = ["text", "lcov", "html"];
export const moduleNameMapper = {
    "^@/(.*)$": "<rootDir>/src/$1"
};
export const setupFilesAfterEnv = ["<rootDir>/tests/setup.ts"];
