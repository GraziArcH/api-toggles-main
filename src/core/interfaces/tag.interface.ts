/**
 * Interface para parâmetros de criação de tag
 */
export interface CreateTagDTO {
    name: string;
}

/**
 * Interface para parâmetros de atualização de tag
 */
export interface UpdateTagDTO {
    id: number;
    name?: string;
}
