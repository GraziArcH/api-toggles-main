import { Request, Response } from "express";
import * as toggleServices from "../../../src/handlers/services/toggle.services";
import * as toggleControllers from "../../../src/handlers/controllers/toggle.controllers";
import { ToggleScopeType } from "versatus-arch-framework/src/core/interfaces/ToggleInterfaces";

// Mock the services
jest.mock("../../../src/handlers/services/toggle.services");

jest.mock("../../../src/core/framework", () => ({
    getEnvInstance: jest.fn()
}));

describe("Toggle Controllers", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    const mockedServices = toggleServices as jest.Mocked<typeof toggleServices>;

    beforeEach(() => {
        mockRequest = {
            params: {},
            newInput: {},
            query: {},
            userId: 1
        };
        mockResponse = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis()
        };
        jest.clearAllMocks();
    });

    describe("listTogglesCTRL", () => {
        it("should return toggles with status 200", async () => {
            const mockToggles = [
                { id: 1, name: "Toggle A", createdAt: new Date(), updatedAt: new Date() },
                { id: 2, name: "Toggle B", createdAt: new Date(), updatedAt: new Date() }
            ];
            mockedServices.listToggles.mockResolvedValue(mockToggles);

            await toggleControllers.listTogglesCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.listToggles).toHaveBeenCalled();
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockToggles
            });
        });
    });

    describe("createToggleCTRL", () => {
        it("should create a toggle with status 201", async () => {
            const mockInput = { name: "New Toggle" };
            const mockCreatedToggle = {
                id: 3,
                name: "New Toggle",
                createdAt: new Date(),
                updatedAt: new Date()
            };
            mockRequest.newInput = mockInput;
            mockedServices.createToggle.mockResolvedValue(mockCreatedToggle);

            await toggleControllers.createToggleCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.createToggle).toHaveBeenCalledWith(mockInput.name);
            expect(mockResponse.status).toHaveBeenCalledWith(201);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockCreatedToggle
            });
        });
    });

    describe("getToggleDetailsCTRL", () => {
        it("should get toggle details with status 200", async () => {
            const mockToggle = {
                id: 1,
                name: "Toggle A",
                createdAt: new Date(),
                updatedAt: new Date()
            };
            mockRequest.params = { id: "1" };
            mockedServices.getToggleById.mockResolvedValue(mockToggle);

            await toggleControllers.getToggleDetailsCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.getToggleById).toHaveBeenCalledWith(1);
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockToggle
            });
        });

        it("should return 400 when ID is invalid", async () => {
            mockRequest.params = { id: "invalid" };

            await toggleControllers.getToggleDetailsCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.getToggleById).not.toHaveBeenCalled();
            expect(mockResponse.status).toHaveBeenCalledWith(400);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: false,
                message: "Invalid toggle ID"
            });
        });
    });

    describe("getToggleByNameCTRL", () => {
        it("should get toggle by name with status 200", async () => {
            const mockToggle = {
                id: 1,
                name: "ToggleA",
                createdAt: new Date(),
                updatedAt: new Date()
            };
            mockRequest.params = { name: "ToggleA" };
            mockedServices.getToggleByName.mockResolvedValue(mockToggle);

            await toggleControllers.getToggleByNameCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.getToggleByName).toHaveBeenCalledWith("ToggleA");
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockToggle
            });
        });
    });

    describe("deleteToggleCTRL", () => {
        it("should delete toggle with status 200", async () => {
            const successMessage = "Toggle deleted successfully";
            mockRequest.params = { id: "1" };
            mockedServices.deleteToggle.mockResolvedValue();

            await toggleControllers.deleteToggleCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.deleteToggle).toHaveBeenCalledWith(1);
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                message: successMessage
            });
        });

        it("should return 400 when ID is invalid", async () => {
            mockRequest.params = { id: "invalid" };

            await toggleControllers.deleteToggleCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.deleteToggle).not.toHaveBeenCalled();
            expect(mockResponse.status).toHaveBeenCalledWith(400);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: false,
                message: "Invalid toggle ID"
            });
        });
    });

    describe("createToggleVersionCTRL", () => {
        it("should create a toggle version with status 201", async () => {
            const mockInput = { toggleId: 1, version: 2 };
            const mockVersionId = 5;
            mockRequest.newInput = mockInput;
            mockRequest.userId = 1;
            mockedServices.createToggleVersion.mockResolvedValue(mockVersionId);

            await toggleControllers.createToggleVersionCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.createToggleVersion).toHaveBeenCalledWith({
                ...mockInput,
                createdBy: 1
            });
            expect(mockResponse.status).toHaveBeenCalledWith(201);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: { versionId: mockVersionId }
            });
        });
    });

    describe("getToggleValueCTRL", () => {
        it("should get toggle value with status 200", async () => {
            const mockValue = true;
            mockRequest.newInput = { toggleName: "ToggleA", userId: 123 };
            mockedServices.getToggleValue.mockResolvedValue(mockValue);

            await toggleControllers.getToggleValueCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.getToggleValue).toHaveBeenCalledWith(mockRequest.newInput);
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: { value: mockValue }
            });
        });
    });

    describe("getToggleValueDetailsCTRL", () => {
        it("should get toggle value details with status 200", async () => {
            const mockDetails = {
                toggleId: 1,
                toggleName: "ToggleA",
                value: true,
                active: true,
                versionNumber: 1,
                resolvedFrom: ToggleScopeType.ENVIRONMENT_USER
            };
            mockRequest.newInput = { toggleName: "ToggleA", environmentId: 1 };
            mockedServices.getToggleValueDetails.mockResolvedValue(mockDetails);

            await toggleControllers.getToggleValueDetailsCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.getToggleValueDetails).toHaveBeenCalledWith(mockRequest.newInput);
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockDetails
            });
        });
    });

    describe("setToggleValueCTRL", () => {
        it("should set toggle value with status 201", async () => {
            const mockInput = {
                toggleName: "ToggleA",
                environmentId: 1,
                value: true
            };
            const mockValueId = 123;
            mockRequest.newInput = mockInput;
            mockRequest.userId = 1;
            mockedServices.setToggleValue.mockResolvedValue(mockValueId);

            await toggleControllers.setToggleValueCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.setToggleValue).toHaveBeenCalledWith({
                ...mockInput,
                createdBy: 1
            });
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: { valueId: mockValueId }
            });
        });
    });

    describe("deactivateToggleValueCTRL", () => {
        it("should deactivate toggle value with status 200", async () => {
            const mockInput = {
                toggleName: "ToggleA",
                environmentId: 1
            };
            const mockValueId = 123;
            mockRequest.newInput = mockInput;
            mockRequest.userId = 1;
            mockedServices.deactivateToggleValue.mockResolvedValue(mockValueId);

            await toggleControllers.deactivateToggleValueCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.deactivateToggleValue).toHaveBeenCalledWith({
                ...mockInput,
                status: false,
                createdBy: 1
            });
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: { valueId: mockValueId }
            });
        });
    });

    describe("getToggleHistoryCTRL", () => {
        it("should get toggle history with status 200", async () => {
            const mockHistory = [
                {
                    id: 1,
                    toggleId: 1,
                    toggleName: "ToggleA",
                    action: "CREATE",
                    timestamp: new Date(),
                    versionNumber: 1,
                    operationType: "CREATE",
                    changedBy: 1,
                    changedAt: new Date()
                }
            ];
            mockRequest.newInput = { toggleName: "ToggleA" };
            mockedServices.getToggleHistory.mockResolvedValue(mockHistory);

            await toggleControllers.getToggleHistoryCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.getToggleHistory).toHaveBeenCalledWith(mockRequest.newInput);
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockHistory
            });
        });
    });

    describe("getActiveTogglesCTRL", () => {
        it("should get active toggles with status 200", async () => {
            const mockToggles = [
                {
                    id: 1,
                    name: "ToggleA",
                    value: true,
                    toggleId: 1,
                    toggleName: "ToggleA",
                    scopeType: ToggleScopeType.ENVIRONMENT_USER
                }
            ];
            mockRequest.newInput = { userId: 123 };
            mockedServices.getActiveTogglesForUser.mockResolvedValue(mockToggles);

            await toggleControllers.getActiveTogglesCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.getActiveTogglesForUser).toHaveBeenCalledWith(mockRequest.newInput);
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockToggles
            });
        });
    });

    describe("evaluateToggleCTRL", () => {
        it("should check if toggle is active for user with status 200", async () => {
            mockRequest.newInput = {
                toggleName: "ToggleA",
                userId: 123,
                environmentId: 1,
                tagId: 2
            };
            mockedServices.isToggleActiveForUser.mockResolvedValue(true);

            await toggleControllers.evaluateToggleCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.isToggleActiveForUser).toHaveBeenCalledWith("ToggleA", 123, 1, 2);
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: { isActive: true }
            });
        });
    });
});
