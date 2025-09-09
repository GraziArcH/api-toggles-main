import { Request, Response } from "express";
import * as tagServices from "../../../src/handlers/services/tag.services";
import * as tagControllers from "../../../src/handlers/controllers/tag.controllers";
import { GlobalError } from "../../../src/core/errors";

// Mock the services
jest.mock("../../../src/handlers/services/tag.services");

jest.mock("../../../src/core/framework", () => ({
    getEnvInstance: jest.fn()
}));

describe("Tag Controllers", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    const mockedServices = tagServices as jest.Mocked<typeof tagServices>;

    beforeEach(() => {
        mockRequest = {
            params: {},
            newInput: {},
            body: {} // Add body to support both patterns
        };
        mockResponse = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis()
        };
        jest.clearAllMocks();
    });

    describe("listTagsCTRL", () => {
        it("should return tags with status 200", async () => {
            const mockTags = [
                { id: 1, name: "Feature A", createdAt: new Date(), updatedAt: new Date() },
                { id: 2, name: "Feature B", createdAt: new Date(), updatedAt: new Date() }
            ];
            mockedServices.listTags.mockResolvedValue(mockTags);

            await tagControllers.listTagsCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.listTags).toHaveBeenCalled();
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockTags
            });
        });

        it("should handle service errors", async () => {
            const error = new GlobalError("Test error", 500);
            mockedServices.listTags.mockRejectedValue(error);

            await expect(tagControllers.listTagsCTRL(mockRequest as Request, mockResponse as Response)).rejects.toThrow(
                error
            );
        });
    });

    describe("createTagCTRL", () => {
        it("should create a tag with status 201", async () => {
            const mockInput = { name: "New Tag" };
            const mockCreatedTag = { id: 3, name: "New Tag", createdAt: new Date(), updatedAt: new Date() };
            mockRequest.body = mockInput; // Add body as well
            mockRequest.newInput = mockInput;
            mockedServices.createTag.mockResolvedValue(mockCreatedTag);

            await tagControllers.createTagCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.createTag).toHaveBeenCalledWith(mockInput);
            expect(mockResponse.status).toHaveBeenCalledWith(201);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockCreatedTag
            });
        });
    });

    describe("getTagDetailsCTRL", () => {
        it("should get tag details with status 200", async () => {
            const mockTag = { id: 1, name: "Feature A", createdAt: new Date(), updatedAt: new Date() };
            mockRequest.params = { id: "1" };
            mockedServices.getTagById.mockResolvedValue(mockTag);

            await tagControllers.getTagDetailsCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.getTagById).toHaveBeenCalledWith(1);
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockTag
            });
        });

        it("should call service with NaN when ID is invalid", async () => {
            mockRequest.params = { id: "invalid" };

            // Mock the service to handle NaN gracefully (or throw an error)
            mockedServices.getTagById.mockRejectedValue(new Error("Invalid ID"));

            await expect(
                tagControllers.getTagDetailsCTRL(mockRequest as Request, mockResponse as Response)
            ).rejects.toThrow("Invalid ID");

            expect(mockedServices.getTagById).toHaveBeenCalledWith(NaN);
        });
    });

    describe("updateTagCTRL", () => {
        it("should update tag with status 200", async () => {
            const mockInput = { name: "Updated Tag" };
            const mockUpdatedTag = { id: 1, name: "Updated Tag", createdAt: new Date(), updatedAt: new Date() };
            mockRequest.params = { id: "1" };
            mockRequest.body = mockInput; // Add body as well since controller might use it
            mockRequest.newInput = mockInput;
            mockedServices.updateTag.mockResolvedValue(mockUpdatedTag);

            await tagControllers.updateTagCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.updateTag).toHaveBeenCalledWith({
                id: 1,
                ...mockInput
            });
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockUpdatedTag
            });
        });

        it("should return 400 when ID is invalid", async () => {
            mockRequest.params = { id: "invalid" };
            mockRequest.body = { name: "Updated Tag" };
            mockRequest.newInput = { name: "Updated Tag" };

            await tagControllers.updateTagCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.updateTag).not.toHaveBeenCalled();
            expect(mockResponse.status).toHaveBeenCalledWith(400);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: false,
                message: "ID de tag inválido"
            });
        });
    });

    describe("deleteTagCTRL", () => {
        it("should delete tag with status 200", async () => {
            const successMessage = "Tag excluída com sucesso";
            mockRequest.params = { id: "1" };
            mockedServices.deleteTag.mockResolvedValue(successMessage);

            await tagControllers.deleteTagCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.deleteTag).toHaveBeenCalledWith(1);
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                message: successMessage
            });
        });

        it("should return 400 when ID is invalid", async () => {
            mockRequest.params = { id: "invalid" };

            await tagControllers.deleteTagCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockedServices.deleteTag).not.toHaveBeenCalled();
            expect(mockResponse.status).toHaveBeenCalledWith(400);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: false,
                message: "ID de tag inválido"
            });
        });
    });
});
