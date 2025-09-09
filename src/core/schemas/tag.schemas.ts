import Joi from "joi";

/**
 * Schema para validação na criação de tags
 */
export const createTagSchema = Joi.object({
    name: Joi.string().required().min(3).max(15).messages({
        "string.base": "Nome deve ser um texto",
        "string.empty": "Nome não pode ser vazio",
        "string.min": "Nome deve ter no mínimo {#limit} caracteres",
        "string.max": "Nome deve ter no máximo {#limit} caracteres",
        "any.required": "Nome é obrigatório"
    })
});

/**
 * Schema para validação na atualização de tags
 */
export const updateTagSchema = Joi.object({
    name: Joi.string().min(3).max(15).messages({
        "string.base": "Nome deve ser um texto",
        "string.empty": "Nome não pode ser vazio",
        "string.min": "Nome deve ter no mínimo {#limit} caracteres",
        "string.max": "Nome deve ter no máximo {#limit} caracteres"
    })
})
    .min(1)
    .messages({
        "object.min": "Ao menos um campo deve ser fornecido para atualização"
    });

/**
 * Schema para validação de ID de tag
 */
export const tagIdSchema = Joi.object({
    id: Joi.string().required().messages({
        "string.base": "ID deve ser um texto",
        "string.empty": "ID não pode ser vazio",
        "any.required": "ID é obrigatório"
    })
});
