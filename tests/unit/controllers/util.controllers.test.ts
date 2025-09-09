import { Request, Response } from "express";
import * as utilControllers from "../../../src/handlers/controllers/util.controllers";

jest.mock("../../../src/core/framework", () => ({
    getEnvInstance: jest.fn()
}));

describe("Util Controllers", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;

    beforeEach(() => {
        mockRequest = {};
        mockResponse = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis()
        };
        jest.clearAllMocks();
    });

    describe("getHealthStatusCTRL", () => {
        it("should return status OK with timestamp", () => {
            // Mock Date for consistent test results
            const mockDate = new Date("2025-06-13T12:00:00Z");
            jest.spyOn(global, "Date").mockImplementation(() => mockDate as unknown as Date);

            utilControllers.getHealthStatusCTRL(mockRequest as Request, mockResponse as Response);

            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                status: "OK",
                timestamp: mockDate
            });

            // Restore original Date implementation
            jest.spyOn(global, "Date").mockRestore();
        });
    });
});
