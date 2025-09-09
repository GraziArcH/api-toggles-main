export interface CreateToggleDTO {
    name: string;
}

export interface CreateToggleVersionDTO {
    description?: string;
    makeCurrent: boolean;
    toggleId: number;
}

export interface EvaluateToggleForUserDTO {
    userId: number;
    environmentId?: number;
    tagId?: number;
    toggleName: string;
}
