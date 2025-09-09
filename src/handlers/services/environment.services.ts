import { Environment } from "versatus-arch-framework/src/core/interfaces/ToggleInterfaces";
import { toggleInstance } from "../../core/framework";
import { CreateEnvironmentDTO, UpdateEnvironmentDTO } from "../../core/interfaces";
import { GlobalError } from "../../core/errors";

/**
 * Lista todos os ambientes disponíveis
 */
const listEnvironments = async (): Promise<Environment[]> => {
    try {
        const environments = await toggleInstance.listEnvironments();
        return environments;
    } catch (error) {
        throw new GlobalError(`Erro ao listar ambientes: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Cria um novo ambiente
 */
const createEnvironment = async (params: CreateEnvironmentDTO): Promise<Environment> => {
    const { name, mnemonic } = params;

    try {
        const createdEnvironment = await toggleInstance.createEnvironment(name, mnemonic);
        return createdEnvironment;
    } catch (error) {
        throw new GlobalError(`Erro ao criar ambiente: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Obtém detalhes de um ambiente específico
 */
const getEnvironmentById = async (id: number): Promise<Environment> => {
    try {
        const environment = await toggleInstance.getEnvironmentById(id);
        return environment;
    } catch (error) {
        throw new GlobalError(`Ambiente não encontrado: ${error.message}`, 404);
    }
};

/**
 * Atualiza um ambiente existente
 * Nota: Esta funcionalidade não está disponível diretamente no framework
 */
const updateEnvironment = async (params: UpdateEnvironmentDTO): Promise<Environment> => {
    const { id, name, mnemonic } = params;

    try {
        const existingEnvironment = await toggleInstance.getEnvironmentById(id);

        if (!existingEnvironment) {
            throw new GlobalError("Ambiente não encontrado", 404);
        }

        const updatedEnvironment = await toggleInstance.updateEnvironment(id, name, mnemonic);

        if (!updatedEnvironment) {
            throw new GlobalError("Erro ao atualizar ambiente", 500);
        }

        return updatedEnvironment;
    } catch (error) {
        throw new GlobalError(`Erro ao atualizar ambiente: ${error.message}`, error.statusCode || 500);
    }
};

/**
 * Exclui um ambiente
 */
const deleteEnvironment = async (id: number) => {
    try {
        const environment = await toggleInstance.getEnvironmentById(id);

        await toggleInstance.deleteEnvironment(environment.id);
    } catch (error) {
        throw new GlobalError(`Erro ao excluir ambiente: ${error.message}`, error.statusCode || 500);
    }

    return "Ambiente excluído com sucesso";
};

export { listEnvironments, createEnvironment, getEnvironmentById, updateEnvironment, deleteEnvironment };
