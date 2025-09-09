import Joi from "joi";

/**
 * Schema para validação na criação de ambientes
 */
export const createEnvironmentSchema = Joi.object({
    name: Joi.string().required().min(3).max(15).messages({
        "string.base": "Nome deve ser um texto",
        "string.empty": "Nome não pode ser vazio",
        "string.min": "Nome deve ter no mínimo {#limit} caracteres",
        "string.max": "Nome deve ter no máximo {#limit} caracteres",
        "any.required": "Nome é obrigatório"
    }),
    mnemonic: Joi.string().required().min(2).max(3).messages({
        "string.base": "Mnemônico deve ser um texto",
        "string.empty": "Mnemônico não pode ser vazio",
        "string.min": "Mnemônico deve ter no mínimo {#limit} caracteres",
        "string.max": "Mnemônico deve ter no máximo {#limit} caracteres",
        "any.required": "Mnemônico é obrigatório"
    })
});

/**
 * Schema para validação na atualização de ambientes
 */
export const updateEnvironmentSchema = Joi.object({
    name: Joi.string().min(3).max(15).messages({
        "string.base": "Nome deve ser um texto",
        "string.empty": "Nome não pode ser vazio",
        "string.min": "Nome deve ter no mínimo {#limit} caracteres",
        "string.max": "Nome deve ter no máximo {#limit} caracteres"
    }),
    mnemonic: Joi.string().min(2).max(3).messages({
        "string.base": "Mnemônico deve ser um texto",
        "string.empty": "Mnemônico não pode ser vazio",
        "string.min": "Mnemônico deve ter no mínimo {#limit} caracteres",
        "string.max": "Mnemônico deve ter no máximo {#limit} caracteres"
    })
})
    .min(1)
    .messages({
        "object.min": "Ao menos um campo deve ser fornecido para atualização"
    });

/**
 * Schema para validação de ID de ambiente
 */
export const environmentIdSchema = Joi.object({
    id: Joi.number().integer().positive().required().messages({
        "number.base": "ID deve ser um número",
        "number.integer": "ID deve ser um número inteiro",
        "number.positive": "ID deve ser um número positivo",
        "any.required": "ID é obrigatório"
    })
});
