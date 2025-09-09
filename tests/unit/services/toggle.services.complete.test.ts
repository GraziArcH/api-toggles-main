import { toggleInstance } from "../../../src/core/framework";
import { GlobalError } from "../../../src/core/errors";
import * as toggleService from "../../../src/handlers/services/toggle.services";
import {
    Toggle,
    ToggleValueResult,
    ToggleHistoryEntry,
    ActiveToggle,
    ToggleScopeType
} from "versatus-arch-framework/src/core/interfaces/ToggleInterfaces";

// Mock the framework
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

describe("Toggle Services (Complete Coverage)", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    // Testing all the methods with both success and error paths

    describe("getToggleValueDetails", () => {
        it("should return toggle value details", async () => {
            const params = { toggleName: "Feature1", environmentId: 1 };
            const mockDetails: ToggleValueResult = {
                toggleName: "Feature1",
                toggleId: 1,
                versionNumber: 1,
                value: true,
                resolvedFrom: ToggleScopeType.ENVIRONMENT_USER,
                environment: "DEV",
                tag: null,
                userId: 1
            };

            (toggleInstance.getToggleValueDetails as jest.Mock).mockResolvedValue(mockDetails);

            const result = await toggleService.getToggleValueDetails(params);

            expect(result).toEqual(mockDetails);
            expect(toggleInstance.getToggleValueDetails).toHaveBeenCalledWith(params);
        });

        it("should throw GlobalError when getting details fails", async () => {
            const params = { toggleName: "NonExistent", environmentId: 1 };
            const error = new Error("Toggle not found");

            (toggleInstance.getToggleValueDetails as jest.Mock).mockRejectedValue(error);

            await expect(toggleService.getToggleValueDetails(params)).rejects.toThrow(GlobalError);
            await expect(toggleService.getToggleValueDetails(params)).rejects.toThrow(
                "Error getting toggle value details: Toggle not found"
            );
        });
    });

    describe("setToggleValue", () => {
        it("should set toggle value", async () => {
            const params = {
                toggleName: "Feature1",
                environmentId: 1,
                value: true,
                toggleVersionId: 1,
                status: true,
                createdBy: 1
            };
            const mockValueId = 123;

            (toggleInstance.setToggleValue as jest.Mock).mockResolvedValue(mockValueId);

            const result = await toggleService.setToggleValue(params);

            expect(result).toEqual(mockValueId);
            expect(toggleInstance.setToggleValue).toHaveBeenCalledWith(params);
        });

        it("should throw GlobalError when setting value fails", async () => {
            const params = {
                toggleName: "NonExistent",
                environmentId: 1,
                value: true,
                toggleVersionId: 1,
                status: true,
                createdBy: 1
            };
            const error = new Error("Toggle not found");

            (toggleInstance.setToggleValue as jest.Mock).mockRejectedValue(error);

            await expect(toggleService.setToggleValue(params)).rejects.toThrow(GlobalError);
            await expect(toggleService.setToggleValue(params)).rejects.toThrow(
                "Error setting toggle value: Toggle not found"
            );
        });
    });

    describe("deactivateToggleValue", () => {
        it("should deactivate toggle value", async () => {
            const params = {
                toggleName: "Feature1",
                environmentId: 1,
                toggleVersionId: 1,
                status: false,
                createdBy: 1
            };
            const mockValueId = 123;

            (toggleInstance.deactivateToggleValue as jest.Mock).mockResolvedValue(mockValueId);

            const result = await toggleService.deactivateToggleValue(params);

            expect(result).toEqual(mockValueId);
            expect(toggleInstance.deactivateToggleValue).toHaveBeenCalledWith(params);
        });

        it("should throw GlobalError when deactivating value fails", async () => {
            const params = {
                toggleName: "NonExistent",
                environmentId: 1,
                toggleVersionId: 1,
                status: false,
                createdBy: 1
            };
            const error = new Error("Toggle not found");

            (toggleInstance.deactivateToggleValue as jest.Mock).mockRejectedValue(error);

            await expect(toggleService.deactivateToggleValue(params)).rejects.toThrow(GlobalError);
            await expect(toggleService.deactivateToggleValue(params)).rejects.toThrow(
                "Error deactivating toggle value: Toggle not found"
            );
        });
    });

    describe("getToggleHistory", () => {
        it("should return toggle history", async () => {
            const filters = { toggleName: "Feature1" };
            const mockHistory: ToggleHistoryEntry[] = [
                {
                    toggleName: "Feature1",
                    versionNumber: 1,
                    operationType: "CREATE",
                    changedAt: new Date(),
                    changedBy: 1
                }
            ];

            (toggleInstance.getToggleHistory as jest.Mock).mockResolvedValue(mockHistory);

            const result = await toggleService.getToggleHistory(filters);

            expect(result).toEqual(mockHistory);
            expect(toggleInstance.getToggleHistory).toHaveBeenCalledWith(filters);
        });

        it("should throw GlobalError when getting history fails", async () => {
            const filters = { toggleName: "NonExistent" };
            const error = new Error("Toggle not found");

            (toggleInstance.getToggleHistory as jest.Mock).mockRejectedValue(error);

            await expect(toggleService.getToggleHistory(filters)).rejects.toThrow(GlobalError);
            await expect(toggleService.getToggleHistory(filters)).rejects.toThrow(
                "Error retrieving toggle history: Toggle not found"
            );
        });
    });

    describe("getActiveTogglesForUser", () => {
        it("should return active toggles for user", async () => {
            const params = { userId: 123 };
            const mockActiveToggles: ActiveToggle[] = [
                {
                    toggleId: 1,
                    toggleName: "Feature1",
                    scopeType: "user"
                }
            ];

            (toggleInstance.getActiveTogglesForUser as jest.Mock).mockResolvedValue(mockActiveToggles);

            const result = await toggleService.getActiveTogglesForUser(params);

            expect(result).toEqual(mockActiveToggles);
            expect(toggleInstance.getActiveTogglesForUser).toHaveBeenCalledWith(params);
        });

        it("should throw GlobalError when getting active toggles fails", async () => {
            const params = { userId: 999 };
            const error = new Error("User not found");

            (toggleInstance.getActiveTogglesForUser as jest.Mock).mockRejectedValue(error);

            await expect(toggleService.getActiveTogglesForUser(params)).rejects.toThrow(GlobalError);
            await expect(toggleService.getActiveTogglesForUser(params)).rejects.toThrow(
                "Error retrieving active toggles: User not found"
            );
        });
    });

    describe("isToggleActiveForUser", () => {
        it("should return true when toggle is active", async () => {
            const toggleName = "Feature1";
            const userId = 123;
            const environmentId = 1;
            const tagId = 2;

            (toggleInstance.isToggleActiveForUser as jest.Mock).mockResolvedValue(true);

            const result = await toggleService.isToggleActiveForUser(toggleName, userId, environmentId, tagId);

            expect(result).toBe(true);
            expect(toggleInstance.isToggleActiveForUser).toHaveBeenCalledWith(toggleName, userId, environmentId, tagId);
        });

        it("should return false when toggle is not active", async () => {
            const toggleName = "Feature1";
            const userId = 123;

            (toggleInstance.isToggleActiveForUser as jest.Mock).mockResolvedValue(false);

            const result = await toggleService.isToggleActiveForUser(toggleName, userId);

            expect(result).toBe(false);
            expect(toggleInstance.isToggleActiveForUser).toHaveBeenCalledWith(toggleName, userId, undefined, undefined);
        });

        it("should throw GlobalError when evaluating toggle fails", async () => {
            const toggleName = "NonExistent";
            const userId = 123;
            const error = new Error("Toggle not found");

            (toggleInstance.isToggleActiveForUser as jest.Mock).mockRejectedValue(error);

            await expect(toggleService.isToggleActiveForUser(toggleName, userId)).rejects.toThrow(GlobalError);
            await expect(toggleService.isToggleActiveForUser(toggleName, userId)).rejects.toThrow(
                "Error evaluating toggle: Toggle not found"
            );
        });
    });
});
