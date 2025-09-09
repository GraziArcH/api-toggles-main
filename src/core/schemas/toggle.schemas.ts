import * as Joi from "joi";

export const createToggleSchema = Joi.object({
    name: Joi.string().required().min(3).max(100).messages({
        "string.base": "Name must be text",
        "string.empty": "Name cannot be empty",
        "string.min": "Name must have at least {#limit} characters",
        "string.max": "Name must have at most {#limit} characters",
        "any.required": "Name is required"
    })
});

export const createToggleVersionSchema = Joi.object({
    toggleId: Joi.number().integer().required().messages({
        "number.base": "Toggle ID must be a number",
        "any.required": "Toggle ID is required"
    }),
    description: Joi.string().required().min(3).max(255).messages({
        "string.base": "Description must be text",
        "string.empty": "Description cannot be empty",
        "string.min": "Description must have at least {#limit} characters",
        "string.max": "Description must have at most {#limit} characters",
        "any.required": "Description is required"
    }),
    makeCurrent: Joi.boolean().required().messages({
        "boolean.base": "Make current must be a boolean",
        "any.required": "Make current is required"
    })
});

export const setToggleValueSchema = Joi.object({
    toggleVersionId: Joi.number().integer().required().messages({
        "number.base": "Toggle version ID must be a number",
        "any.required": "Toggle version ID is required"
    }),
    environmentId: Joi.number().integer().optional().messages({
        "number.base": "Environment ID must be a number"
    }),
    tagId: Joi.number().integer().optional().messages({
        "number.base": "Tag ID must be a number"
    }),
    userId: Joi.number().integer().optional().messages({
        "number.base": "User ID must be a number"
    }),
    status: Joi.boolean().required().messages({
        "boolean.base": "Status must be a boolean",
        "any.required": "Status is required"
    }),
    reason: Joi.string().min(3).max(255).optional().messages({
        "string.base": "Reason must be text",
        "string.min": "Reason must have at least {#limit} characters",
        "string.max": "Reason must have at most {#limit} characters"
    })
})
    .or("environmentId", "tagId", "userId")
    .messages({
        "object.missing": "At least one of environmentId, tagId, or userId must be provided"
    });

export const deactivateToggleValueSchema = Joi.object({
    toggleVersionId: Joi.number().integer().required().messages({
        "number.base": "Toggle version ID must be a number",
        "any.required": "Toggle version ID is required"
    }),
    environmentId: Joi.number().integer().optional().messages({
        "number.base": "Environment ID must be a number"
    }),
    tagId: Joi.number().integer().optional().messages({
        "number.base": "Tag ID must be a number"
    }),
    userId: Joi.number().integer().optional().messages({
        "number.base": "User ID must be a number"
    }),
    status: Joi.boolean().default(false),
    reason: Joi.string().min(3).max(255).optional().messages({
        "string.base": "Reason must be text",
        "string.min": "Reason must have at least {#limit} characters",
        "string.max": "Reason must have at most {#limit} characters"
    })
})
    .or("environmentId", "tagId", "userId")
    .messages({
        "object.missing": "At least one of environmentId, tagId, or userId must be provided"
    });

export const getToggleValueSchema = Joi.object({
    toggleName: Joi.string().required().messages({
        "string.base": "Toggle name must be text",
        "string.empty": "Toggle name cannot be empty",
        "any.required": "Toggle name is required"
    }),
    environmentId: Joi.number().integer().optional().messages({
        "number.base": "Environment ID must be a number"
    }),
    tagId: Joi.number().integer().optional().messages({
        "number.base": "Tag ID must be a number"
    }),
    userId: Joi.number().integer().optional().messages({
        "number.base": "User ID must be a number"
    })
});

export const evaluateToggleSchema = Joi.object({
    toggleName: Joi.string().required().messages({
        "string.base": "Toggle name must be text",
        "string.empty": "Toggle name cannot be empty",
        "any.required": "Toggle name is required"
    }),
    userId: Joi.number().integer().required().messages({
        "number.base": "User ID must be a number",
        "any.required": "User ID is required"
    }),
    environmentId: Joi.number().integer().optional().messages({
        "number.base": "Environment ID must be a number",
        "any.required": "Environment ID is required"
    }),
    tagId: Joi.number().integer().optional().messages({
        "number.base": "Tag ID must be a number"
    })
});

export const toggleHistorySchema = Joi.object({
    toggleName: Joi.string().optional().messages({
        "string.base": "Toggle name must be text"
    }),
    startDate: Joi.date().iso().optional().messages({
        "date.base": "Start date must be a valid date",
        "date.format": "Start date must be in ISO format"
    }),
    endDate: Joi.date().iso().optional().messages({
        "date.base": "End date must be a valid date",
        "date.format": "End date must be in ISO format"
    })
});

export const getActiveTogglesSchema = Joi.object({
    userId: Joi.number().integer().required().messages({
        "number.base": "User ID must be a number",
        "any.required": "User ID is required"
    }),
    environmentId: Joi.number().integer().optional().messages({
        "number.base": "Environment ID must be a number"
    }),
    tagId: Joi.number().integer().optional().messages({
        "number.base": "Tag ID must be a number"
    })
});
