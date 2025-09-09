import {
    Toggle,
    ToggleValueResult,
    ToggleHistoryEntry,
    ActiveToggle,
    ToggleValueQuery,
    CreateToggleVersionParams,
    SetToggleValueParams,
    ToggleHistoryFilters,
    GetActiveTogglesParams
} from "versatus-arch-framework/src/core/interfaces/ToggleInterfaces";
import { toggleInstance } from "../../core/framework";
import { GlobalError } from "../../core/errors";

/**
 * Lists all available toggles
 */
const listToggles = async (): Promise<Toggle[]> => {
    try {
        const toggles = await toggleInstance.listToggles();
        return toggles;
    } catch (error) {
        throw new GlobalError(`Error listing toggles: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Creates a new toggle
 */
const createToggle = async (name: string): Promise<Toggle> => {
    try {
        const toggle = await toggleInstance.createToggle(name);
        return toggle;
    } catch (error) {
        throw new GlobalError(`Error creating toggle: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Gets details of a specific toggle
 */
const getToggleById = async (id: number): Promise<Toggle | null> => {
    try {
        const toggle = await toggleInstance.getToggleById(id);
        return toggle;
    } catch (error) {
        throw new GlobalError(`Toggle not found: ${error.message}`, error.statusCode || 404);
    }
};

/**
 * Gets details of a toggle by name
 */
const getToggleByName = async (name: string): Promise<Toggle | null> => {
    try {
        const toggle = await toggleInstance.getToggleByName(name);
        return toggle;
    } catch (error) {
        throw new GlobalError(`Toggle not found: ${error.message}`, error.statusCode || 404);
    }
};

/**
 * Deletes a toggle
 */
const deleteToggle = async (id: number): Promise<void> => {
    try {
        await toggleInstance.deleteToggle(id);
    } catch (error) {
        throw new GlobalError(`Error deleting toggle: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Creates a new version of a toggle
 */
const createToggleVersion = async (params: CreateToggleVersionParams): Promise<number> => {
    try {
        const versionId = await toggleInstance.createToggleVersion(params);
        return versionId;
    } catch (error) {
        throw new GlobalError(`Error creating toggle version: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Gets the value of a toggle
 */
const getToggleValue = async (params: ToggleValueQuery): Promise<boolean> => {
    try {
        const value = await toggleInstance.getToggleValue(params);
        return value;
    } catch (error) {
        throw new GlobalError(`Error getting toggle value: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Gets detailed information about a toggle value
 */
const getToggleValueDetails = async (params: ToggleValueQuery): Promise<ToggleValueResult> => {
    try {
        const details = await toggleInstance.getToggleValueDetails(params);
        return details;
    } catch (error) {
        throw new GlobalError(`Error getting toggle value details: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Sets a value for a toggle
 */
const setToggleValue = async (params: SetToggleValueParams): Promise<number> => {
    try {
        const valueId = await toggleInstance.setToggleValue(params);
        return valueId;
    } catch (error) {
        throw new GlobalError(`Error setting toggle value: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Deactivates a toggle value
 */
const deactivateToggleValue = async (params: SetToggleValueParams): Promise<number> => {
    try {
        const valueId = await toggleInstance.deactivateToggleValue(params);
        return valueId;
    } catch (error) {
        throw new GlobalError(`Error deactivating toggle value: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Gets toggle history
 */
const getToggleHistory = async (filters: ToggleHistoryFilters): Promise<ToggleHistoryEntry[]> => {
    try {
        const history = await toggleInstance.getToggleHistory(filters);
        return history;
    } catch (error) {
        throw new GlobalError(`Error retrieving toggle history: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Gets active toggles for a user
 */
const getActiveTogglesForUser = async (params: GetActiveTogglesParams): Promise<ActiveToggle[]> => {
    try {
        const activeToggles = await toggleInstance.getActiveTogglesForUser(params);
        return activeToggles;
    } catch (error) {
        throw new GlobalError(`Error retrieving active toggles: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Checks if a toggle is active for a user
 */
const isToggleActiveForUser = async (
    toggleName: string,
    userId: number,
    environmentId?: number,
    tagId?: number
): Promise<boolean> => {
    try {
        const isActive = await toggleInstance.isToggleActiveForUser(toggleName, userId, environmentId, tagId);
        return isActive;
    } catch (error) {
        throw new GlobalError(`Error evaluating toggle: ${error.message}`, error.statusCode || 500);
    }
};

export {
    listToggles,
    createToggle,
    getToggleById,
    getToggleByName,
    deleteToggle,
    createToggleVersion,
    getToggleValue,
    getToggleValueDetails,
    setToggleValue,
    deactivateToggleValue,
    getToggleHistory,
    getActiveTogglesForUser,
    isToggleActiveForUser
};
