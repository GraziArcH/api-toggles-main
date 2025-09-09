import { Request, Response } from "express";
import { GlobalError } from "../../../src/core/errors";
import errorHandler from "../../../src/handlers/middlewares/errorHandler.middleware";
import { logInstance } from "../../../src/core/framework";

// Mock the framework
jest.mock("../../../src/core/framework", () => ({
    logInstance: {
        setError: jest.fn()
    }
}));

describe("Error Handler Middleware", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let mockNext: jest.Mock;

    beforeEach(() => {
        mockRequest = {};
        mockResponse = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis()
        };
        mockNext = jest.fn();
        jest.clearAllMocks();
    });

    it("should handle GlobalError instances properly", () => {
        // Create a GlobalError instance
        const globalError = new GlobalError("Test global error", 400);

        // Call the error handler
        errorHandler(globalError, mockRequest as Request, mockResponse as Response, mockNext);

        // Assertions
        expect(logInstance.setError).toHaveBeenCalledWith(globalError, "Test global error");
        expect(mockResponse.status).toHaveBeenCalledWith(400);
        expect(mockResponse.json).toHaveBeenCalledWith({
            sucess: false, // Note: there's a typo in the actual code "sucess" should be "success"
            message: "Test global error"
        });
    });

    it("should handle regular Error instances with message", () => {
        // Create a standard Error
        const regularError = new Error("Regular error");

        // Call the error handler
        errorHandler(regularError, mockRequest as Request, mockResponse as Response, mockNext);

        // Assertions
        expect(logInstance.setError).toHaveBeenCalledWith(regularError, "Regular error");
        expect(mockResponse.status).toHaveBeenCalledWith(500);
        expect(mockResponse.json).toHaveBeenCalledWith({
            success: false,
            message: "Internal server error"
        });
    });

    it("should handle Error instances without message", () => {
        // Create an error without a message
        const errorWithoutMessage = new Error();
        errorWithoutMessage.message = "";

        // Call the error handler
        errorHandler(errorWithoutMessage, mockRequest as Request, mockResponse as Response, mockNext);

        // Assertions
        expect(logInstance.setError).toHaveBeenCalledWith(errorWithoutMessage, "Internal server error");
        expect(mockResponse.status).toHaveBeenCalledWith(500);
        expect(mockResponse.json).toHaveBeenCalledWith({
            success: false,
            message: "Internal server error"
        });
    });
});
