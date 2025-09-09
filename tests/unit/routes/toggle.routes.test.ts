import request from "supertest";
import express from "express";
import toggleRouter from "../../../src/handlers/routes/toggle.routes";
import * as toggleControllers from "../../../src/handlers/controllers/toggle.controllers";
import errorHandler from "../../../src/handlers/middlewares/errorHandler.middleware";

// Mock the controllers
jest.mock("../../../src/handlers/controllers/toggle.controllers");

// Mock the schema validator middleware
jest.mock("../../../src/handlers/middlewares/schemaValidator.middleware", () => ({
    __esModule: true,
    default: () => (req: any, res: any, next: any) => {
        req.newInput = req.method === "GET" ? req.query : req.body;
        next();
    }
}));

jest.mock("../../../src/core/framework", () => ({
    getEnvInstance: jest.fn()
}));

describe("Toggle Routes", () => {
    let app: express.Application;

    beforeEach(() => {
        app = express();
        app.use(express.json());
        app.use("/toggles", toggleRouter);
        app.use(errorHandler);
        jest.clearAllMocks();
    });

    describe("GET /toggles", () => {
        it("should list all toggles", async () => {
            const mockResponse = { success: true, data: [] };
            (toggleControllers.listTogglesCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).get("/toggles");

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(toggleControllers.listTogglesCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("POST /toggles", () => {
        it("should create a new toggle", async () => {
            const newToggle = { name: "New Feature Toggle" };
            const mockResponse = { success: true, data: { id: 1, ...newToggle } };

            (toggleControllers.createToggleCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(201).json(mockResponse);
            });

            const response = await request(app).post("/toggles").send(newToggle);

            expect(response.status).toBe(201);
            expect(response.body).toEqual(mockResponse);
            expect(toggleControllers.createToggleCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("GET /toggles/active", () => {
        it("should get active toggles for user", async () => {
            const mockResponse = { success: true, data: [] };
            (toggleControllers.getActiveTogglesCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).get("/toggles/active").query({ userId: 123 });

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(toggleControllers.getActiveTogglesCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("GET /toggles/history", () => {
        it("should get toggle history", async () => {
            const mockResponse = { success: true, data: [] };
            (toggleControllers.getToggleHistoryCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).get("/toggles/history").query({ toggleName: "Feature A" });

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(toggleControllers.getToggleHistoryCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("GET /toggles/evaluate", () => {
        it("should evaluate toggle for user", async () => {
            const mockResponse = { success: true, data: { isActive: true } };
            (toggleControllers.evaluateToggleCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app)
                .get("/toggles/evaluate")
                .query({ toggleName: "Feature A", userId: 123 });

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(toggleControllers.evaluateToggleCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("GET /toggles/value", () => {
        it("should get toggle value", async () => {
            const mockResponse = { success: true, data: { value: true } };
            (toggleControllers.getToggleValueCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).get("/toggles/value").query({ toggleName: "Feature A" });

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(toggleControllers.getToggleValueCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("GET /toggles/name/:name", () => {
        it("should get toggle by name", async () => {
            const mockResponse = { success: true, data: { id: 1, name: "Feature A" } };
            (toggleControllers.getToggleByNameCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).get("/toggles/name/Feature%20A");

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(toggleControllers.getToggleByNameCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("GET /toggles/:id", () => {
        it("should get toggle by id", async () => {
            const mockResponse = { success: true, data: { id: 1, name: "Feature Toggle" } };

            (toggleControllers.getToggleDetailsCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).get("/toggles/1");

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(toggleControllers.getToggleDetailsCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("DELETE /toggles/:id", () => {
        it("should delete a toggle", async () => {
            const mockResponse = { success: true, message: "Toggle deleted successfully" };

            (toggleControllers.deleteToggleCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).delete("/toggles/1");

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(toggleControllers.deleteToggleCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("POST /toggles/versions", () => {
        it("should create a toggle version", async () => {
            const versionData = {
                toggleId: 1,
                description: "New version",
                makeCurrent: true
            };
            const mockResponse = { success: true, data: { versionId: 5 } };

            (toggleControllers.createToggleVersionCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(201).json(mockResponse);
            });

            const response = await request(app).post("/toggles/versions").send(versionData);

            expect(response.status).toBe(201);
            expect(response.body).toEqual(mockResponse);
            expect(toggleControllers.createToggleVersionCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("GET /toggles/value/details", () => {
        it("should get toggle value details", async () => {
            const mockResponse = {
                success: true,
                data: {
                    value: true,
                    source: "environment",
                    toggleId: 1,
                    versionId: 2
                }
            };
            (toggleControllers.getToggleValueDetailsCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app)
                .get("/toggles/value/details")
                .query({ toggleName: "Feature A", environmentId: 1 });

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(toggleControllers.getToggleValueDetailsCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("POST /toggles/value", () => {
        it("should set toggle value", async () => {
            const valueData = {
                toggleVersionId: 1,
                environmentId: 1,
                status: true,
                reason: "Enabling feature"
            };
            const mockResponse = { success: true, data: { valueId: 10 } };

            (toggleControllers.setToggleValueCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).post("/toggles/value").send(valueData);

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(toggleControllers.setToggleValueCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("POST /toggles/value/deactivate", () => {
        it("should deactivate toggle value", async () => {
            const deactivateData = {
                toggleVersionId: 1,
                environmentId: 1,
                reason: "Disabling feature"
            };
            const mockResponse = { success: true, data: { valueId: 11 } };

            (toggleControllers.deactivateToggleValueCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).post("/toggles/value/deactivate").send(deactivateData);

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(toggleControllers.deactivateToggleValueCTRL).toHaveBeenCalledTimes(1);
        });
    });
});
