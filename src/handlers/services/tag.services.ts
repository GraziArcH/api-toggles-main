import { Tag } from "versatus-arch-framework/src/core/interfaces/ToggleInterfaces";
import { toggleInstance } from "../../core/framework";
import { CreateTagDTO, UpdateTagDTO } from "../../core/interfaces";
import { GlobalError } from "../../core/errors";

/**
 * Lista todas as tags disponíveis
 */
const listTags = async (): Promise<Tag[]> => {
    try {
        const tags = await toggleInstance.listTags();
        return tags;
    } catch (error) {
        throw new GlobalError(`Erro ao listar tags: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Cria uma nova tag
 */
const createTag = async (params: CreateTagDTO): Promise<Tag> => {
    const { name } = params;

    try {
        const createdTag = await toggleInstance.createTag(name);

        return createdTag;
    } catch (error) {
        throw new GlobalError(`Erro ao criar tag: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Obtém detalhes de uma tag específica
 */
const getTagById = async (id: number): Promise<Tag> => {
    try {
        const tag = await toggleInstance.getTagById(id);

        return tag;
    } catch (error) {
        throw new GlobalError(`Tag não encontrada: ${error.message}`, error.statusCode || 404);
    }
};

/**
 * Atualiza uma tag existente
 */
const updateTag = async (params: UpdateTagDTO): Promise<Tag> => {
    const { id, name } = params;

    // Verificamos primeiro se a tag existe
    const existingTag = await toggleInstance.getTagById(id);

    if (!existingTag) {
        throw new GlobalError("Tag não encontrada", 404);
    }

    // Se o nome não for fornecido, usamos o nome atual
    const updatedName = name || existingTag.name;

    try {
        const updatedTag = await toggleInstance.updateTag(id, updatedName);

        if (!updatedTag) {
            throw new GlobalError("Erro ao recuperar detalhes da tag atualizada", 500);
        }

        return updatedTag;
    } catch (error) {
        throw new GlobalError(`Erro ao atualizar tag: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Exclui uma tag
 */
const deleteTag = async (id: number) => {
    // Verificamos primeiro se a tag existe
    const tag = await toggleInstance.getTagById(id);

    if (!tag) {
        throw new GlobalError("Tag não encontrada", 404);
    }
    // Excluímos a tag
    try {
        await toggleInstance.deleteTag(tag.id);
    } catch (error) {
        throw new GlobalError(`Erro ao excluir tag: ${error.message}`, error.statusCode || 500);
    }

    return "Tag excluída com sucesso";
};

export { listTags, createTag, getTagById, updateTag, deleteTag };
