import request from "supertest";
import express from "express";
import tagRoutes from "../../../src/handlers/routes/tag.routes";
import * as tagControllers from "../../../src/handlers/controllers/tag.controllers";
import errorHandler from "../../../src/handlers/middlewares/errorHandler.middleware";

// Mock the controllers
jest.mock("../../../src/handlers/controllers/tag.controllers");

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

describe("Tag Routes", () => {
    let app: express.Application;

    beforeEach(() => {
        app = express();
        app.use(express.json());
        app.use("/tags", tagRoutes);
        app.use(errorHandler);
        jest.clearAllMocks();
    });

    describe("GET /tags", () => {
        it("should list all tags", async () => {
            const mockResponse = { success: true, data: [] };
            (tagControllers.listTagsCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).get("/tags");

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(tagControllers.listTagsCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("POST /tags", () => {
        it("should create a new tag", async () => {
            const newTag = { name: "Feature Test" };
            const mockResponse = { success: true, data: { id: 1, ...newTag } };

            (tagControllers.createTagCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(201).json(mockResponse);
            });

            const response = await request(app).post("/tags").send(newTag);

            expect(response.status).toBe(201);
            expect(response.body).toEqual(mockResponse);
            expect(tagControllers.createTagCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("GET /tags/:id", () => {
        it("should get tag by id", async () => {
            const mockResponse = { success: true, data: { id: 1, name: "Feature Test" } };

            (tagControllers.getTagDetailsCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).get("/tags/1");

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(tagControllers.getTagDetailsCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("PUT /tags/:id", () => {
        it("should update a tag", async () => {
            const updateData = { name: "Updated Feature" };
            const mockResponse = { success: true, data: { id: 1, ...updateData } };

            (tagControllers.updateTagCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).put("/tags/1").send(updateData);

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(tagControllers.updateTagCTRL).toHaveBeenCalledTimes(1);
        });
    });

    describe("DELETE /tags/:id", () => {
        it("should delete a tag", async () => {
            const mockResponse = { success: true, message: "Tag excluída com sucesso" };

            (tagControllers.deleteTagCTRL as jest.Mock).mockImplementation((req, res) => {
                res.status(200).json(mockResponse);
            });

            const response = await request(app).delete("/tags/1");

            expect(response.status).toBe(200);
            expect(response.body).toEqual(mockResponse);
            expect(tagControllers.deleteTagCTRL).toHaveBeenCalledTimes(1);
        });
    });
});
