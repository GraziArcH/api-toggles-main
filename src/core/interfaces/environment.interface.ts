/**
 * Interface para parâmetros de criação de ambiente
 */
export interface CreateEnvironmentDTO {
    name: string;
    mnemonic: string;
}

/**
 * Interface para parâmetros de atualização de ambiente
 */
export interface UpdateEnvironmentDTO {
    id: number;
    name?: string;
    mnemonic?: string;
}
