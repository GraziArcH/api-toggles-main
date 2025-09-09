import { Request, Response } from "express";
import * as toggleService from "../services/toggle.services";
import {
    CreateToggleVersionParams,
    SetToggleValueParams,
    ToggleValueQuery,
    GetActiveTogglesParams,
    ToggleHistoryFilters
} from "versatus-arch-framework/src/core/interfaces/ToggleInterfaces";
import {
    CreateToggleDTO,
    CreateToggleVersionDTO,
    EvaluateToggleForUserDTO
} from "../../core/interfaces/toggle.interface";

/**
 * Controller for listing toggles.
 */
export const listTogglesCTRL = async (req: Request, res: Response) => {
    const toggles = await toggleService.listToggles();
    return res.status(200).json({
        success: true,
        data: toggles
    });
};

/**
 * Controller for creating a toggle.
 */
export const createToggleCTRL = async (req: Request, res: Response) => {
    const { name } = req.newInput as CreateToggleDTO;
    const toggle = await toggleService.createToggle(name);
    return res.status(201).json({
        success: true,
        data: toggle
    });
};

/**
 * Controller for getting details of a toggle.
 */
export const getToggleDetailsCTRL = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid toggle ID"
        });
    }
    const toggle = await toggleService.getToggleById(id);
    return res.status(200).json({
        success: true,
        data: toggle
    });
};

/**
 * Controller for getting details of a toggle by name.
 */
export const getToggleByNameCTRL = async (req: Request, res: Response) => {
    const { name } = req.params;
    if (!name && typeof name !== "string") {
        return res.status(400).json({
            success: false,
            message: "Toggle name is required and must be a string"
        });
    }
    const toggle = await toggleService.getToggleByName(name);
    return res.status(200).json({
        success: true,
        data: toggle
    });
};

/**
 * Controller for deleting a toggle.
 */
export const deleteToggleCTRL = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid toggle ID"
        });
    }
    await toggleService.deleteToggle(id);
    return res.status(200).json({
        success: true,
        message: "Toggle deleted successfully"
    });
};

/**
 * Controller for creating a toggle version.
 */
export const createToggleVersionCTRL = async (req: Request, res: Response) => {
    const params: CreateToggleVersionParams = {
        ...(req.newInput as CreateToggleVersionDTO),
        createdBy: req.userId
    };

    const versionId = await toggleService.createToggleVersion(params);
    return res.status(201).json({
        success: true,
        data: { versionId }
    });
};

/**
 * Controller for getting a toggle value.
 */
export const getToggleValueCTRL = async (req: Request, res: Response) => {
    const params = req.newInput as ToggleValueQuery;
    const value = await toggleService.getToggleValue(params);
    return res.status(200).json({
        success: true,
        data: { value }
    });
};

/**
 * Controller for getting detailed toggle value information.
 */
export const getToggleValueDetailsCTRL = async (req: Request, res: Response) => {
    const params = req.newInput as ToggleValueQuery;
    const details = await toggleService.getToggleValueDetails(params);
    return res.status(200).json({
        success: true,
        data: details
    });
};

/**
 * Controller for setting a toggle value.
 */
export const setToggleValueCTRL = async (req: Request, res: Response) => {
    const baseParams = req.newInput as SetToggleValueParams;
    const params = {
        ...baseParams,
        createdBy: req.userId
    };
    const valueId = await toggleService.setToggleValue(params);
    return res.status(200).json({
        success: true,
        data: { valueId }
    });
};

/**
 * Controller for deactivating a toggle value.
 */
export const deactivateToggleValueCTRL = async (req: Request, res: Response) => {
    const baseParams = req.newInput as SetToggleValueParams;
    const params = {
        ...baseParams,
        status: false,
        createdBy: req.userId
    };
    const valueId = await toggleService.deactivateToggleValue(params);
    return res.status(200).json({
        success: true,
        data: { valueId }
    });
};

/**
 * Controller for evaluating if a toggle is active for a user.
 */
export const evaluateToggleCTRL = async (req: Request, res: Response) => {
    const params = req.newInput as EvaluateToggleForUserDTO;

    const isActive = await toggleService.isToggleActiveForUser(
        params.toggleName,
        params.userId,
        params.environmentId,
        params.tagId
    );

    return res.status(200).json({
        success: true,
        data: { isActive }
    });
};

/**
 * Controller for getting toggle history.
 */
export const getToggleHistoryCTRL = async (req: Request, res: Response) => {
    const filters = req.newInput as ToggleHistoryFilters;
    const history = await toggleService.getToggleHistory(filters);
    return res.status(200).json({
        success: true,
        data: history
    });
};

/**
 * Controller for getting active toggles for a user.
 */
export const getActiveTogglesCTRL = async (req: Request, res: Response) => {
    const params = req.newInput as GetActiveTogglesParams;
    const activeToggles = await toggleService.getActiveTogglesForUser(params);
    return res.status(200).json({
        success: true,
        data: activeToggles
    });
};
