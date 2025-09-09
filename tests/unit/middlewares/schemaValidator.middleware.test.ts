import { Request, Response } from "express";
import Joi from "joi";
import { GlobalError } from "../../../src/core/errors";
import schemaValidatorMiddleware from "../../../src/handlers/middlewares/schemaValidator.middleware";

// Helper function to mock throwing an error in a jest test
const expectToThrowGlobalError = async (fn: () => Promise<any>, message: string, statusCode: number) => {
    try {
        await fn();
        // If we reach here, the function didn't throw an error as expected
        fail("Expected function to throw a GlobalError");
    } catch (error) {
        expect(error).toBeInstanceOf(GlobalError);
        expect(error.message).toBe(message);
        expect(error.statusCode).toBe(statusCode);
    }
};

describe("Schema Validator Middleware", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let mockNext: jest.Mock;

    beforeEach(() => {
        mockRequest = {
            method: "POST",
            body: {},
            query: {}
        };
        mockResponse = {};
        mockNext = jest.fn();
        jest.clearAllMocks();
    });

    it("should validate POST request data successfully", async () => {
        // Create a schema that expects name and age fields
        const schema = Joi.object({
            name: Joi.string().required(),
            age: Joi.number().required()
        });

        // Set up request body
        mockRequest.body = { name: "Test User", age: 30 };

        // Create the middleware function
        const middleware = schemaValidatorMiddleware(schema);

        // Call the middleware
        await middleware(mockRequest as Request, mockResponse as Response, mockNext);

        // Assertions
        expect(mockRequest.newInput).toEqual({ name: "Test User", age: 30 });
        expect(mockNext).toHaveBeenCalled();
    });

    it("should validate GET request data successfully and convert numeric strings", async () => {
        // Create a schema that expects id and limit fields
        const schema = Joi.object({
            id: Joi.number().required(),
            limit: Joi.number().required()
        });

        // Set up request with method GET and query parameters
        mockRequest.method = "GET";
        mockRequest.query = { id: "123", limit: "10" };

        // Create the middleware function
        const middleware = schemaValidatorMiddleware(schema);

        // Call the middleware
        await middleware(mockRequest as Request, mockResponse as Response, mockNext);

        // Assertions
        expect(mockRequest.newInput).toEqual({ id: 123, limit: 10 });
        expect(mockNext).toHaveBeenCalled();
    });

    it("should throw error for invalid data", async () => {
        // Create a schema that expects name and age fields
        const schema = Joi.object({
            name: Joi.string().required(),
            age: Joi.number().required()
        });

        // Set up request with invalid data (missing age)
        mockRequest.body = { name: "Test User" };

        // Create the middleware function
        const middleware = schemaValidatorMiddleware(schema);

        // Expect the middleware to throw a GlobalError
        await expectToThrowGlobalError(
            () => middleware(mockRequest as Request, mockResponse as Response, mockNext),
            '"age" is required',
            400
        );

        // Next should not be called when validation fails
        expect(mockNext).not.toHaveBeenCalled();
    });

    it("should strip unknown properties", async () => {
        // Create a schema that only expects name field
        const schema = Joi.object({
            name: Joi.string().required()
        });

        // Set up request with extra fields
        mockRequest.body = { name: "Test User", extraField: "should be removed" };

        // Create the middleware function
        const middleware = schemaValidatorMiddleware(schema);

        // Call the middleware
        await middleware(mockRequest as Request, mockResponse as Response, mockNext);

        // Assertions
        expect(mockRequest.newInput).toEqual({ name: "Test User" });
        expect(mockRequest.newInput).not.toHaveProperty("extraField");
        expect(mockNext).toHaveBeenCalled();
    });

    it("should return multiple validation errors", async () => {
        // Create a schema with multiple validations
        const schema = Joi.object({
            name: Joi.string().min(3).required(),
            age: Joi.number().min(18).required(),
            email: Joi.string().email().required()
        });

        // Set up request with multiple invalid fields
        mockRequest.body = { name: "A", age: 17, email: "not-an-email" };

        // Create the middleware function
        const middleware = schemaValidatorMiddleware(schema);

        // Expect the middleware to throw a GlobalError with multiple messages
        await expectToThrowGlobalError(
            () => middleware(mockRequest as Request, mockResponse as Response, mockNext),
            '"name" length must be at least 3 characters long, "age" must be greater than or equal to 18, "email" must be a valid email',
            400
        );

        // Next should not be called when validation fails
        expect(mockNext).not.toHaveBeenCalled();
    });
});
