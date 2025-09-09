import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { GlobalError } from "../../../src/core/errors";
import validateTokenMiddleware from "../../../src/handlers/middlewares/validateToken.middleware";

// Mock dependencies
jest.mock("versatus-arch-framework/arch-framework", () => ({
    ArchFramework: {
        getTokenInstance: jest.fn().mockReturnValue({
            validateToken: jest.fn()
        })
    }
}));

jest.mock("jsonwebtoken", () => ({
    decode: jest.fn()
}));

jest.mock("@archoffice/domain-infraestructure", () => ({
    userFacade: {
        getUserIdByIDPUserId: jest.fn()
    }
}));

describe("ValidateToken Middleware", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let mockNext: jest.Mock;
    const ArchFramework = require("versatus-arch-framework/arch-framework").ArchFramework;
    const userFacade = require("@archoffice/domain-infraestructure").userFacade;

    beforeEach(() => {
        mockRequest = {
            headers: {}
        };
        mockResponse = {};
        mockNext = jest.fn();
        jest.clearAllMocks();
    });

    it("should throw error when token is not provided", async () => {
        try {
            await validateTokenMiddleware(mockRequest as Request, mockResponse as Response, mockNext);
            fail("Expected middleware to throw an error");
        } catch (error) {
            expect(error).toBeInstanceOf(GlobalError);
            expect(error.message).toBe("Erro ao validar o token de autenticação: Token não fornecido");
            expect(error.statusCode).toBe(401);
        }

        expect(mockNext).not.toHaveBeenCalled();
    });

    it("should throw error when token is invalid", async () => {
        // Setup
        mockRequest.headers = { authorization: "Bearer fake-token" };
        ArchFramework.getTokenInstance().validateToken.mockResolvedValue(false);

        try {
            await validateTokenMiddleware(mockRequest as Request, mockResponse as Response, mockNext);
            fail("Expected middleware to throw an error");
        } catch (error) {
            expect(error).toBeInstanceOf(GlobalError);
            expect(error.message).toBe("Erro ao validar o token de autenticação: Token inválido");
            expect(error.statusCode).toBe(401);
        }

        expect(ArchFramework.getTokenInstance().validateToken).toHaveBeenCalledWith("fake-token");
        expect(mockNext).not.toHaveBeenCalled();
    });

    it("should throw error when token scope does not include api-toggles", async () => {
        // Setup
        mockRequest.headers = { authorization: "Bearer valid-token" };
        ArchFramework.getTokenInstance().validateToken.mockResolvedValue(true);
        (jwt.decode as jest.Mock).mockReturnValue({ scope: ["other-scope"], sub: "user-123" });

        try {
            await validateTokenMiddleware(mockRequest as Request, mockResponse as Response, mockNext);
            fail("Expected middleware to throw an error");
        } catch (error) {
            expect(error).toBeInstanceOf(GlobalError);
            expect(error.message).toBe("Erro ao validar o token de autenticação: Token não possui escopo necessário");
            expect(error.statusCode).toBe(401);
        }

        expect(jwt.decode).toHaveBeenCalledWith("valid-token");
        expect(mockNext).not.toHaveBeenCalled();
    });

    it("should throw error when user ID is not found", async () => {
        // Setup
        mockRequest.headers = { authorization: "Bearer valid-token" };
        ArchFramework.getTokenInstance().validateToken.mockResolvedValue(true);
        (jwt.decode as jest.Mock).mockReturnValue({ scope: ["api-toggles"], sub: "user-123" });
        userFacade.getUserIdByIDPUserId.mockResolvedValue({ value: null });

        try {
            await validateTokenMiddleware(mockRequest as Request, mockResponse as Response, mockNext);
            fail("Expected middleware to throw an error");
        } catch (error) {
            expect(error).toBeInstanceOf(GlobalError);
            expect(error.message).toBe(
                "Erro ao validar o token de autenticação: ID de usuário não encontrado no PGDB."
            );
            expect(error.statusCode).toBe(404);
        }

        expect(userFacade.getUserIdByIDPUserId).toHaveBeenCalledWith("user-123");
        expect(mockNext).not.toHaveBeenCalled();
    });

    it("should set userId and call next() when token is valid", async () => {
        // Setup
        mockRequest.headers = { authorization: "Bearer valid-token" };
        ArchFramework.getTokenInstance().validateToken.mockResolvedValue(true);
        (jwt.decode as jest.Mock).mockReturnValue({ scope: ["api-toggles"], sub: "user-123" });
        userFacade.getUserIdByIDPUserId.mockResolvedValue({ value: 456 });

        await validateTokenMiddleware(mockRequest as Request, mockResponse as Response, mockNext);

        expect(mockRequest.userId).toBe(456);
        expect(mockNext).toHaveBeenCalled();
    });

    it("should handle and wrap errors during execution", async () => {
        // Setup
        mockRequest.headers = { authorization: "Bearer valid-token" };
        const testError = new Error("Test error");
        ArchFramework.getTokenInstance().validateToken.mockRejectedValue(testError);

        try {
            await validateTokenMiddleware(mockRequest as Request, mockResponse as Response, mockNext);
            fail("Expected middleware to throw an error");
        } catch (error) {
            expect(error).toBeInstanceOf(GlobalError);
            expect(error.message).toBe("Erro ao validar o token de autenticação: Test error");
            expect(error.statusCode).toBe(500);
        }

        expect(mockNext).not.toHaveBeenCalled();
    });
});
