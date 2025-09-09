import { toggleInstance } from "../../../src/core/framework";
import { GlobalError } from "../../../src/core/errors";
import * as toggleService from "../../../src/handlers/services/toggle.services"; // Ensure this file exists at the specified path
import {
    Toggle,
    ToggleValueResult,
    ToggleHistoryEntry,
    ActiveToggle,
    ToggleScopeType
} from "versatus-arch-framework/src/core/interfaces/ToggleInterfaces";

jest.mock("../../../src/core/framework", () => ({
    toggleInstance: {
        listToggles: jest.fn(),
        createToggle: jest.fn(),
        getToggleById: jest.fn(),
        getToggleByName: jest.fn(),
        deleteToggle: jest.fn(),
        createToggleVersion: jest.fn(),
        getToggleValue: jest.fn(),
        getToggleValueDetails: jest.fn(),
        setToggleValue: jest.fn(),
        deactivateToggleValue: jest.fn(),
        getToggleHistory: jest.fn(),
        getActiveTogglesForUser: jest.fn(),
        isToggleActiveForUser: jest.fn()
    }
}));

describe("Toggle Services", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("listToggles", () => {
        it("should return a list of toggles", async () => {
            const mockToggles: Toggle[] = [
                { id: 1, name: "Feature Toggle 1", createdAt: new Date(), updatedAt: new Date() },
                { id: 2, name: "Feature Toggle 2", createdAt: new Date(), updatedAt: new Date() }
            ];

            (toggleInstance.listToggles as jest.Mock).mockResolvedValue(mockToggles);

            const result = await toggleService.listToggles();

            expect(result).toEqual(mockToggles);
            expect(toggleInstance.listToggles).toHaveBeenCalledTimes(1);
        });

        it("should throw GlobalError when listing fails", async () => {
            const error = new Error("Database error");
            (toggleInstance.listToggles as jest.Mock).mockRejectedValue(error);

            await expect(toggleService.listToggles()).rejects.toThrow(GlobalError);
            await expect(toggleService.listToggles()).rejects.toThrow("Error listing toggles: Database error");
        });
    });

    describe("createToggle", () => {
        it("should create a new toggle", async () => {
            const newToggle: Toggle = {
                id: 3,
                name: "New Feature",
                createdAt: new Date(),
                updatedAt: new Date()
            };

            (toggleInstance.createToggle as jest.Mock).mockResolvedValue(newToggle);

            const result = await toggleService.createToggle("New Feature");

            expect(result).toEqual(newToggle);
            expect(toggleInstance.createToggle).toHaveBeenCalledWith("New Feature");
        });

        it("should throw GlobalError when creation fails", async () => {
            const error = new Error("Duplicate toggle");
            (toggleInstance.createToggle as jest.Mock).mockRejectedValue(error);

            await expect(toggleService.createToggle("Test")).rejects.toThrow(GlobalError);
            await expect(toggleService.createToggle("Test")).rejects.toThrow("Error creating toggle: Duplicate toggle");
        });
    });

    describe("getToggleById", () => {
        it("should return toggle by id", async () => {
            const mockToggle: Toggle = {
                id: 1,
                name: "Feature A",
                createdAt: new Date(),
                updatedAt: new Date()
            };
            (toggleInstance.getToggleById as jest.Mock).mockResolvedValue(mockToggle);

            const result = await toggleService.getToggleById(1);

            expect(result).toEqual(mockToggle);
            expect(toggleInstance.getToggleById).toHaveBeenCalledWith(1);
        });

        it("should throw 404 error when toggle not found", async () => {
            const error = new Error("Not found");
            (toggleInstance.getToggleById as jest.Mock).mockRejectedValue(error);

            await expect(toggleService.getToggleById(999)).rejects.toThrow(GlobalError);
            await expect(toggleService.getToggleById(999)).rejects.toThrow("Toggle not found: Not found");
        });
    });

    describe("getToggleByName", () => {
        it("should return toggle by name", async () => {
            const mockToggle: Toggle = {
                id: 1,
                name: "Feature A",
                createdAt: new Date(),
                updatedAt: new Date()
            };
            (toggleInstance.getToggleByName as jest.Mock).mockResolvedValue(mockToggle);

            const result = await toggleService.getToggleByName("Feature A");

            expect(result).toEqual(mockToggle);
            expect(toggleInstance.getToggleByName).toHaveBeenCalledWith("Feature A");
        });

        it("should throw 404 error when toggle not found", async () => {
            const error = new Error("Not found");
            (toggleInstance.getToggleByName as jest.Mock).mockRejectedValue(error);

            await expect(toggleService.getToggleByName("NonExistent")).rejects.toThrow(GlobalError);
            await expect(toggleService.getToggleByName("NonExistent")).rejects.toThrow("Toggle not found: Not found");
        });
    });

    describe("deleteToggle", () => {
        it("should delete a toggle successfully", async () => {
            (toggleInstance.deleteToggle as jest.Mock).mockResolvedValue(undefined);

            await toggleService.deleteToggle(1);

            expect(toggleInstance.deleteToggle).toHaveBeenCalledWith(1);
        });

        it("should throw GlobalError when deletion fails", async () => {
            const error = new Error("Cannot delete");
            (toggleInstance.deleteToggle as jest.Mock).mockRejectedValue(error);

            await expect(toggleService.deleteToggle(1)).rejects.toThrow(GlobalError);
            await expect(toggleService.deleteToggle(1)).rejects.toThrow("Error deleting toggle: Cannot delete");
        });
    });

    describe("createToggleVersion", () => {
        it("should create a new toggle version", async () => {
            const params = {
                toggleId: 1,
                description: "New version",
                createdBy: 123,
                makeCurrent: true
            };

            (toggleInstance.createToggleVersion as jest.Mock).mockResolvedValue(5);

            const result = await toggleService.createToggleVersion(params);

            expect(result).toBe(5);
            expect(toggleInstance.createToggleVersion).toHaveBeenCalledWith(params);
        });

        it("should throw GlobalError when creation fails", async () => {
            const params = {
                toggleId: 1,
                description: "New version",
                createdBy: 123,
                makeCurrent: true
            };
            const error = new Error("Version creation failed");
            (toggleInstance.createToggleVersion as jest.Mock).mockRejectedValue(error);

            await expect(toggleService.createToggleVersion(params)).rejects.toThrow(GlobalError);
            await expect(toggleService.createToggleVersion(params)).rejects.toThrow(
                "Error creating toggle version: Version creation failed"
            );
        });
    });

    describe("getToggleValue", () => {
        it("should return toggle value", async () => {
            const params = {
                toggleName: "Feature A",
                environmentId: 1,
                userId: 123
            };

            (toggleInstance.getToggleValue as jest.Mock).mockResolvedValue(true);

            const result = await toggleService.getToggleValue(params);

            expect(result).toBe(true);
            expect(toggleInstance.getToggleValue).toHaveBeenCalledWith(params);
        });

        it("should throw GlobalError when getting value fails", async () => {
            const params = {
                toggleName: "Feature A",
                environmentId: 1
            };
            const error = new Error("Value not found");
            (toggleInstance.getToggleValue as jest.Mock).mockRejectedValue(error);

            await expect(toggleService.getToggleValue(params)).rejects.toThrow(GlobalError);
            await expect(toggleService.getToggleValue(params)).rejects.toThrow(
                "Error getting toggle value: Value not found"
            );
        });
    });

    describe("getToggleValueDetails", () => {
        it("should return toggle value details", async () => {
            const params = {
                toggleName: "Feature A",
                environmentId: 1
            };
            const mockDetails: ToggleValueResult = {
                toggleName: "Feature A",
                toggleId: 1,
                versionNumber: 2,
                value: true,
                resolvedFrom: ToggleScopeType.ENVIRONMENT,
                environment: "production",
                tag: "feature",
                userId: 123
            };

            (toggleInstance.getToggleValueDetails as jest.Mock).mockResolvedValue(mockDetails);

            const result = await toggleService.getToggleValueDetails(params);

            expect(result).toEqual(mockDetails);
            expect(toggleInstance.getToggleValueDetails).toHaveBeenCalledWith(params);
        });
    });

    describe("setToggleValue", () => {
        it("should set toggle value", async () => {
            const params = {
                toggleVersionId: 1,
                environmentId: 1,
                status: true,
                createdBy: 123,
                reason: "Testing"
            };

            (toggleInstance.setToggleValue as jest.Mock).mockResolvedValue(10);

            const result = await toggleService.setToggleValue(params);

            expect(result).toBe(10);
            expect(toggleInstance.setToggleValue).toHaveBeenCalledWith(params);
        });
    });

    describe("deactivateToggleValue", () => {
        it("should deactivate toggle value", async () => {
            const params = {
                toggleVersionId: 1,
                environmentId: 1,
                status: false,
                createdBy: 123,
                reason: "Deactivating"
            };

            (toggleInstance.deactivateToggleValue as jest.Mock).mockResolvedValue(11);

            const result = await toggleService.deactivateToggleValue(params);

            expect(result).toBe(11);
            expect(toggleInstance.deactivateToggleValue).toHaveBeenCalledWith(params);
        });
    });

    describe("getToggleHistory", () => {
        it("should return toggle history", async () => {
            const filters = {
                toggleName: "Feature A",
                startDate: new Date("2024-01-01"),
                endDate: new Date("2024-12-31")
            };
            const mockHistory: ToggleHistoryEntry[] = [
                {
                    toggleName: "Feature A",
                    versionNumber: 1,
                    environmentName: "production",
                    tagName: "feature",
                    userId: 123,
                    operationType: "create",
                    previousStatus: undefined,
                    newStatus: true,
                    changedAt: new Date(),
                    changedBy: 123,
                    reason: "Initial creation"
                }
            ];

            (toggleInstance.getToggleHistory as jest.Mock).mockResolvedValue(mockHistory);

            const result = await toggleService.getToggleHistory(filters);

            expect(result).toEqual(mockHistory);
            expect(toggleInstance.getToggleHistory).toHaveBeenCalledWith(filters);
        });
    });

    describe("getActiveTogglesForUser", () => {
        it("should return active toggles for user", async () => {
            const params = {
                userId: 123,
                environmentId: 1
            };
            const mockActiveToggles: ActiveToggle[] = [
                {
                    toggleId: 1,
                    toggleName: "Feature A",
                    scopeType: ToggleScopeType.ENVIRONMENT,
                    environmentId: 1,
                    environmentName: "Production",
                    tagId: 1,
                    tagName: "Feature",
                    userId: 123
                }
            ];

            (toggleInstance.getActiveTogglesForUser as jest.Mock).mockResolvedValue(mockActiveToggles);

            const result = await toggleService.getActiveTogglesForUser(params);

            expect(result).toEqual(mockActiveToggles);
            expect(toggleInstance.getActiveTogglesForUser).toHaveBeenCalledWith(params);
        });
    });

    describe("isToggleActiveForUser", () => {
        it("should return true when toggle is active", async () => {
            (toggleInstance.isToggleActiveForUser as jest.Mock).mockResolvedValue(true);

            const result = await toggleService.isToggleActiveForUser("Feature A", 123, 1, 2);

            expect(result).toBe(true);
            expect(toggleInstance.isToggleActiveForUser).toHaveBeenCalledWith("Feature A", 123, 1, 2);
        });

        it("should return false when toggle is not active", async () => {
            (toggleInstance.isToggleActiveForUser as jest.Mock).mockResolvedValue(false);

            const result = await toggleService.isToggleActiveForUser("Feature B", 123);

            expect(result).toBe(false);
            expect(toggleInstance.isToggleActiveForUser).toHaveBeenCalledWith("Feature B", 123, undefined, undefined);
        });
    });
});
