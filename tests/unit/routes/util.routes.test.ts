import request from "supertest";
import express from "express";
import * as utilControllers from "../../../src/handlers/controllers/util.controllers";

// Mock dependencies BEFORE importing the routes
jest.mock("../../../src/handlers/controllers/util.controllers");

// Create mock middleware functions
const mockServeMiddleware = (req: any, res: any, next: any) => next();
const mockSetupMiddleware = (req: any, res: any) => res.send("Swagger UI");

jest.mock("swagger-ui-express", () => ({
    serve: mockServeMiddleware,
    setup: jest.fn().mockReturnValue(mockSetupMiddleware)
}));

jest.mock("yaml", () => ({
    parse: jest.fn().mockReturnValue({ info: { title: "Mock API" } })
}));

// Mock fs and path modules
jest.mock("fs", () => ({
    readFileSync: jest.fn().mockReturnValue("swagger: 2.0")
}));

jest.mock("path", () => ({
    resolve: jest.fn().mockReturnValue("/mocked/path/swagger.yml")
}));

// Import routes AFTER all mocks are set up
import utilRoutes from "../../../src/handlers/routes/util.routes";

describe("Util Routes", () => {
    let app: express.Application;
    const mockedControllers = utilControllers as jest.Mocked<typeof utilControllers>;

    beforeEach(() => {
        app = express();
        app.use(express.json());
        app.use("/", utilRoutes);
        jest.clearAllMocks();
    });

    describe("GET /health", () => {
        it("should call getHealthStatusCTRL", async () => {
            // Setup mock
            mockedControllers.getHealthStatusCTRL.mockImplementation((req, res) => {
                return res.status(200).json({ status: "OK", timestamp: new Date() });
            });

            // Make request
            const response = await request(app).get("/health");

            // Assertions
            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty("status", "OK");
            expect(response.body).toHaveProperty("timestamp");
            expect(mockedControllers.getHealthStatusCTRL).toHaveBeenCalled();
        });
    });

    describe("GET /docs", () => {
        it("should serve Swagger UI", async () => {
            // Make request
            const response = await request(app).get("/docs");

            // Assertions
            expect(response.status).toBe(200);
            expect(response.text).toBe("Swagger UI");
        });
    });
});
