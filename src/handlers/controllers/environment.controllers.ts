import { Request, Response } from "express";
import {
    createEnvironment,
    deleteEnvironment,
    getEnvironmentById,
    listEnvironments,
    updateEnvironment
} from "../services/environment.services";
import { CreateEnvironmentDTO, UpdateEnvironmentDTO } from "../../core/interfaces/environment.interface";

/**
 * Controller para listagem de ambientes.
 */
export const listEnvironmentsCTRL = async (req: Request, res: Response) => {
    const environments = await listEnvironments();

    return res.status(200).json({
        success: true,
        data: environments
    });
};

/**
 * Controller para criação de ambiente.
 */
export const createEnvironmentCTRL = async (req: Request, res: Response) => {
    // Use the validated input from the middleware
    const environmentData: CreateEnvironmentDTO = req.newInput as CreateEnvironmentDTO;
    const environment = await createEnvironment(environmentData);

    return res.status(201).json({
        success: true,
        data: environment
    });
};

/**
 * Controller para obter detalhes de um ambiente.
 */
export const getEnvironmentDetailsCTRL = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "ID de ambiente inválido"
        });
    }

    const environment = await getEnvironmentById(id);

    return res.status(200).json({
        success: true,
        data: environment
    });
};

/**
 * Controller para atualização de ambiente.
 */
export const updateEnvironmentCTRL = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "ID de ambiente inválido"
        });
    }

    // Use the validated input from the middleware
    const updateData: UpdateEnvironmentDTO = {
        id,
        ...req.newInput
    };
    const updatedEnvironment = await updateEnvironment(updateData);

    return res.status(200).json({
        success: true,
        data: updatedEnvironment
    });
};

/**
 * Controller para exclusão de ambiente.
 */
export const deleteEnvironmentCTRL = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "ID de ambiente inválido"
        });
    }

    const message = await deleteEnvironment(id);
    return res.status(200).json({
        success: true,
        message
    });
};
