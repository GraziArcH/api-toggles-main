/**
 * Exporta as interfaces do módulo de ambientes
 */
export * from "./environment.interface";

/**
 * Exporta as interfaces do módulo de tags
 */
export * from "./tag.interface";

/**
 * Interface que define a estrutura de um token decodificado.
 *
 * Essa interface tipa os objetos que representam os dados contidos em um token JWT.
 */
export interface DecodedToken {
    exp: number; // Data de expiração do token
    iat: number; // Data de emissão do token
    jti: string; // Identificador único do token
    iss: string; // Emissor do token
    sub: string; // Assunto do token (geralmente um identificador do usuário)
    typ: string; // Tipo do token
    azp: string; // Destinatário do token
    session_state: string; // Estado da sessão associada ao token
    acr: string; // Nível de autenticação
    scope: string; // Escopo de permissões do token
    sid: string; // Identificador da sessão
    email_verified: boolean; // Indica se o e-mail foi verificado
    name: string; // Nome do usuário
    groups: string[]; // Grupos aos quais o usuário pertence
    preferred_username: string; // Nome de usuário preferido
    given_name: string; // Primeiro nome do usuário
    family_name: string; // Sobrenome do usuário
    email: string; // E-mail do usuário
}
