import { Request, Response } from "express";
import * as environmentServices from "../../../src/handlers/services/environment.services";
import * as environmentControllers from "../../../src/handlers/controllers/environment.controllers";
import { GlobalError } from "../../../src/core/errors";

// Mock the services
jest.mock("../../../src/handlers/services/environment.services");

jest.mock("../../../src/core/framework", () => ({
    getEnvInstance: jest.fn()
}));

describe("Environment Controllers", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    const mockedServices = environmentServices as jest.Mocked<typeof environmentServices>;

    beforeEach(() => {
        mockRequest = {
            params: {},
            newInput: {}
        };
        mockResponse = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis()
        };
        jest.clearAllMocks();
    });

    describe("listEnvironmentsCTRL", () => {
        it("should return environments with status 200", async () => {
            const mockEnvironments = [
                { id: 1, name: "Development", mnemonic: "DEV", createdAt: new Date(), updatedAt: new Date() },
                { id: 2, name: "Production", mnemonic: "PRD", createdAt: new Date(), updatedAt: new Date() }
            ];
            mockedServices.listEnvironments.mockResolvedValue(mockEnvironments);

            await environmentControllers.listEnvironmentsCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.listEnvironments).toHaveBeenCalled();
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockEnvironments
            });
        });

        it("should handle service errors", async () => {
            const error = new GlobalError("Test error", 500);
            mockedServices.listEnvironments.mockRejectedValue(error);

            await expect(
                environmentControllers.listEnvironmentsCTRL(mockRequest as Request, mockResponse as Response)
            ).rejects.toThrow(error);
        });
    });

    describe("createEnvironmentCTRL", () => {
        it("should create an environment with status 201", async () => {
            const mockInput = { name: "Test", mnemonic: "TST", createdAt: new Date(), updatedAt: new Date() };
            const mockCreatedEnv = { id: 3, ...mockInput };
            mockRequest.newInput = mockInput;
            mockedServices.createEnvironment.mockResolvedValue(mockCreatedEnv);

            await environmentControllers.createEnvironmentCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.createEnvironment).toHaveBeenCalledWith(mockInput);
            expect(mockResponse.status).toHaveBeenCalledWith(201);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockCreatedEnv
            });
        });
    });

    describe("getEnvironmentDetailsCTRL", () => {
        it("should get environment details with status 200", async () => {
            const mockEnv = {
                id: 1,
                name: "Development",
                mnemonic: "DEV",
                createdAt: new Date(),
                updatedAt: new Date()
            };
            mockRequest.params = { id: "1" };
            mockedServices.getEnvironmentById.mockResolvedValue(mockEnv);

            await environmentControllers.getEnvironmentDetailsCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.getEnvironmentById).toHaveBeenCalledWith(1);
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockEnv
            });
        });

        it("should return 400 when ID is invalid", async () => {
            mockRequest.params = { id: "invalid" };

            await environmentControllers.getEnvironmentDetailsCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.getEnvironmentById).not.toHaveBeenCalled();
            expect(mockResponse.status).toHaveBeenCalledWith(400);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: false,
                message: "ID de ambiente inválido"
            });
        });
    });

    describe("updateEnvironmentCTRL", () => {
        it("should update environment with status 200", async () => {
            const mockInput = { name: "Updated", mnemonic: "UPD", createdAt: new Date(), updatedAt: new Date() };
            const mockUpdatedEnv = { id: 1, ...mockInput };
            mockRequest.params = { id: "1" };
            mockRequest.newInput = mockInput;
            mockedServices.updateEnvironment.mockResolvedValue(mockUpdatedEnv);

            await environmentControllers.updateEnvironmentCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.updateEnvironment).toHaveBeenCalledWith({
                id: 1,
                ...mockInput
            });
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockUpdatedEnv
            });
        });

        it("should return 400 when ID is invalid", async () => {
            mockRequest.params = { id: "invalid" };
            mockRequest.newInput = { name: "Updated", mnemonic: "UPD" };

            await environmentControllers.updateEnvironmentCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.updateEnvironment).not.toHaveBeenCalled();
            expect(mockResponse.status).toHaveBeenCalledWith(400);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: false,
                message: "ID de ambiente inválido"
            });
        });
    });

    describe("deleteEnvironmentCTRL", () => {
        it("should delete environment with status 200", async () => {
            const successMessage = "Ambiente excluído com sucesso";
            mockRequest.params = { id: "1" };
            mockedServices.deleteEnvironment.mockResolvedValue(successMessage);

            await environmentControllers.deleteEnvironmentCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.deleteEnvironment).toHaveBeenCalledWith(1);
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                message: successMessage
            });
        });

        it("should return 400 when ID is invalid", async () => {
            mockRequest.params = { id: "invalid" };

            await environmentControllers.deleteEnvironmentCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.deleteEnvironment).not.toHaveBeenCalled();
            expect(mockResponse.status).toHaveBeenCalledWith(400);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: false,
                message: "ID de ambiente inválido"
            });
        });
    });
});
