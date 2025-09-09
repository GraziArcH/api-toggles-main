import express from "express";
import { Request, Response, NextFunction } from "express";
import { GlobalError } from "../../src/core/errors";

// Mock express-async-errors
jest.mock("express-async-errors", () => ({}));

// Mock router
const mockRouter = express.Router();
mockRouter.use = jest.fn();

jest.mock("../../src/handlers/routes", () => mockRouter);

// Mock error handler middleware
const mockErrorHandler = jest.fn();
jest.mock("../../src/handlers/middlewares/errorHandler.middleware", () => mockErrorHandler);

// Mock ensure-envs
const mockGetEnvVariables = jest.fn().mockResolvedValue(true);
jest.mock("../../src/core/configuration/ensure-envs", () => ({
    getEnvVariables: mockGetEnvVariables
}));

describe("App", () => {
    let originalConsoleLog: any;
    let mockApp: any;
    let mockListen: jest.Mock;

    beforeEach(() => {
        // Save original console.log
        originalConsoleLog = console.log;
        // Mock console.log
        console.log = jest.fn();

        // Clear mocks
        jest.clearAllMocks();

        // Reset modules before each test
        jest.resetModules();

        // Create mock app
        mockListen = jest.fn().mockImplementation((port, callback) => {
            // Call the callback asynchronously to simulate server start
            setImmediate(() => callback());
            return { on: jest.fn() };
        });

        mockApp = {
            disable: jest.fn(),
            use: jest.fn(),
            listen: mockListen
        };

        // Mock express
        jest.doMock("express", () => {
            const mockExpress = () => mockApp;
            mockExpress.json = jest.fn().mockReturnValue("json-middleware");
            mockExpress.Router = () => mockRouter;
            return mockExpress;
        });
    });

    afterEach(() => {
        // Restore original console.log
        console.log = originalConsoleLog;
        jest.dontMock("express");
    });

    it("should initialize express app with middlewares and routes", async () => {
        // Mock process.env
        process.env.API_TOGGLES_PORT = "3000";

        // Import app.ts - this will execute the module code
        require("../../src/app");

        // Wait for async operations
        await new Promise((resolve) => setImmediate(resolve));

        // Get express instance
        const express = require("express");

        // Verify express app setup
        expect(mockApp.disable).toHaveBeenCalledWith("x-powered-by");
        expect(express.json).toHaveBeenCalled();
        expect(mockApp.use).toHaveBeenCalledWith("json-middleware");

        // Check that the syntax error middleware was added (it's a function)
        const syntaxErrorMiddlewareCalls = mockApp.use.mock.calls.filter(
            (call: any[]) => typeof call[0] === "function" && call[0].length === 4
        );
        expect(syntaxErrorMiddlewareCalls.length).toBeGreaterThan(0);

        // Check that the logging middleware was added
        const loggingMiddlewareCalls = mockApp.use.mock.calls.filter(
            (call: any[]) => typeof call[0] === "function" && call[0].length === 3
        );
        expect(loggingMiddlewareCalls.length).toBeGreaterThan(0);

        expect(mockApp.use).toHaveBeenCalledWith(mockRouter);
        expect(mockApp.use).toHaveBeenCalledWith(mockErrorHandler);

        // Verify server start
        expect(mockApp.listen).toHaveBeenCalledWith("3000", expect.any(Function));
        expect(mockGetEnvVariables).toHaveBeenCalled();
        expect(console.log).toHaveBeenCalledWith("A API de toggles foi iniciada com sucesso");
    });

    it("should handle JSON syntax errors", () => {
        // Mock process.env
        process.env.API_TOGGLES_PORT = "3000";

        // Import app.ts
        require("../../src/app");

        // Find the syntax error middleware from the mock calls
        const syntaxErrorMiddleware = mockApp.use.mock.calls.find(
            (call: any[]) => typeof call[0] === "function" && call[0].length === 4
        )?.[0];

        expect(syntaxErrorMiddleware).toBeDefined();

        // Mock request, response and next function
        const mockReq = {} as Request;
        const mockRes = {} as Response;
        const mockNext = jest.fn();

        // Test with SyntaxError
        const syntaxError = new SyntaxError("Invalid JSON");

        // When using express-async-errors, the middleware can throw and it will be caught
        // We'll mock this behavior by catching the error ourselves
        let thrownError: any;
        try {
            syntaxErrorMiddleware(syntaxError, mockReq, mockRes, mockNext);
        } catch (error) {
            thrownError = error;
        }

        // Verify the correct error was thrown
        expect(thrownError.message).toBe("JSON inválido no corpo da requisição");
        expect(thrownError.statusCode).toBe(400);
        expect(mockNext).not.toHaveBeenCalled();

        // Test with other error type - should call next()
        jest.clearAllMocks();
        const otherError = new Error("Some other error");
        syntaxErrorMiddleware(otherError, mockReq, mockRes, mockNext);
        expect(mockNext).toHaveBeenCalledWith();
    });
});
