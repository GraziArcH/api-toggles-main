import { Request, Response } from "express";
import { listTags, createTag, getTagById, updateTag, deleteTag } from "../services/tag.services";
import { CreateTagDTO } from "../../core/interfaces";

/**
 * Controller para listagem de tags.
 */
export const listTagsCTRL = async (req: Request, res: Response) => {
    const tags = await listTags();
    return res.status(200).json({
        success: true,
        data: tags
    });
};

/**
 * Controller para criação de tag.
 */
export const createTagCTRL = async (req: Request, res: Response) => {
    const tag = await createTag(req.newInput as CreateTagDTO);
    return res.status(201).json({
        success: true,
        data: tag
    });
};

/**
 * Controller para obter detalhes de uma tag.
 */
export const getTagDetailsCTRL = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const tag = await getTagById(id);
    return res.status(200).json({
        success: true,
        data: tag
    });
};

/**
 * Controller para atualização de tag.
 */
export const updateTagCTRL = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "ID de tag inválido"
        });
    }
    const updatedTag = await updateTag({
        id,
        ...req.body
    });
    return res.status(200).json({
        success: true,
        data: updatedTag
    });
};

/**
 * Controller para exclusão de tag.
 */
export const deleteTagCTRL = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "ID de tag inválido"
        });
    }
    const result = await deleteTag(id);
    return res.status(200).json({
        success: true,
        message: result
    });
};
