/**
 * Classe GlobalError estende a classe nativa Error.
 * Representa erros globais com um código de status HTTP e uma mensagem de erro.
 */
export class GlobalError extends Error {
    statusCode: number;

    /**
     * Construtor para criar uma instância de GlobalError.
     *
     * @param {string} message - A mensagem de erro.
     * @param {number} statusCode - O código de status HTTP.
     */
    constructor(message: string, statusCode: number) {
        super(message); // Chama o construtor da classe Error
        this.statusCode = statusCode;

        // Manter o protótipo correto ao trabalhar com herança em ES5 e versões anteriores
        Object.setPrototypeOf(this, GlobalError.prototype);
    }
}
