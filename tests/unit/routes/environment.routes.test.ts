import request from "supertest";
import express from "express";
import environmentRoutes from "../../../src/handlers/routes/environment.routes";
import * as environmentControllers from "../../../src/handlers/controllers/environment.controllers";
import errorHandler from "../../../src/handlers/middlewares/errorHandler.middleware";

// Mock the controllers
jest.mock("../../../src/handlers/controllers/environment.controllers");

// Mock the schema validator middleware
jest.mock("../../../src/handlers/middlewares/schemaValidator.middleware", () => ({
    __esModule: true,
    default: () => (req: any, res: any, next: any) => {
        req.newInput = req.body;
        next();
    }
}));

jest.mock("../../../src/core/framework", () => ({
    getEnvInstance: jest.fn()
}));

describe("Environment Routes", () => {
    let app: express.Application;

    beforeEach(() => {
        app = express();
        app.use(express.json());
        app.use("/environments", environmentRoutes);
        app.use(errorHandler);
        jest.clearAllMocks();
    });

    describe("GET /environments", () => {
        it("should list all environments", async () => {
            const mockResponse = { success: true, data: [] };
            (environmentControllers.listEnvironmentsCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).get("/environments");

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(environmentControllers.listEnvironmentsCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("POST /environments", () => {
        it("should create a new environment", async () => {
            const newEnvironment = { name: "Test", mnemonic: "TST" };
            const mockResponse = { success: true, data: { id: 1, ...newEnvironment } };

            (environmentControllers.createEnvironmentCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(201).json(mockResponse);
            });

            const response = await request(app).post("/environments").send(newEnvironment);

            expect(response.status).toBe(201);
            expect(response.body).toEqual(mockResponse);
            expect(environmentControllers.createEnvironmentCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("GET /environments/:id", () => {
        it("should get environment by id", async () => {
            const mockResponse = { success: true, data: { id: 1, name: "Test", mnemonic: "TST" } };

            (environmentControllers.getEnvironmentDetailsCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).get("/environments/1");

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(environmentControllers.getEnvironmentDetailsCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("PUT /environments/:id", () => {
        it("should update an environment", async () => {
            const updateData = { name: "Updated", mnemonic: "UPD" };
            const mockResponse = { success: true, data: { id: 1, ...updateData } };

            (environmentControllers.updateEnvironmentCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).put("/environments/1").send(updateData);

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(environmentControllers.updateEnvironmentCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("DELETE /environments/:id", () => {
        it("should delete an environment", async () => {
            const mockResponse = { success: true, message: "Ambiente excluído com sucesso" };

            (environmentControllers.deleteEnvironmentCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).delete("/environments/1");

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(environmentControllers.deleteEnvironmentCTRL).toHaveBeenCalledTimes(1);
        });
    });
});
