import { toggleInstance } from "../../../src/core/framework";
import { GlobalError } from "../../../src/core/errors";
import {
    listEnvironments,
    createEnvironment,
    getEnvironmentById,
    updateEnvironment,
    deleteEnvironment
} from "../../../src/handlers/services/environment.services";

// Mock the framework
jest.mock("../../../src/core/framework", () => ({
    toggleInstance: {
        listEnvironments: jest.fn(),
        createEnvironment: jest.fn(),
        getEnvironmentById: jest.fn(),
        updateEnvironment: jest.fn(),
        deleteEnvironment: jest.fn()
    }
}));

describe("Environment Services", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("listEnvironments", () => {
        it("should return a list of environments", async () => {
            const mockEnvironments = [
                { id: 1, name: "Development", mnemonic: "DEV" },
                { id: 2, name: "Production", mnemonic: "PRD" }
            ];

            (toggleInstance.listEnvironments as jest.Mock).mockResolvedValue(mockEnvironments);

            const result = await listEnvironments();

            expect(result).toEqual(mockEnvironments);
            expect(toggleInstance.listEnvironments).toHaveBeenCalledTimes(1);
        });

        it("should throw GlobalError when listing fails", async () => {
            const error = new Error("Database connection failed");
            (toggleInstance.listEnvironments as jest.Mock).mockRejectedValue(error);

            await expect(listEnvironments()).rejects.toThrow(GlobalError);
            await expect(listEnvironments()).rejects.toThrow("Erro ao listar ambientes: Database connection failed");
        });
    });

    describe("createEnvironment", () => {
        it("should create a new environment", async () => {
            const newEnvironment = { id: 3, name: "Staging", mnemonic: "STG" };
            const params = { name: "Staging", mnemonic: "STG" };

            (toggleInstance.createEnvironment as jest.Mock).mockResolvedValue(newEnvironment);

            const result = await createEnvironment(params);

            expect(result).toEqual(newEnvironment);
            expect(toggleInstance.createEnvironment).toHaveBeenCalledWith("Staging", "STG");
        });

        it("should throw GlobalError when creation fails", async () => {
            const params = { name: "Test", mnemonic: "TST" };
            const error = new Error("Duplicate environment");
            (toggleInstance.createEnvironment as jest.Mock).mockRejectedValue(error);

            await expect(createEnvironment(params)).rejects.toThrow(GlobalError);
            await expect(createEnvironment(params)).rejects.toThrow("Erro ao criar ambiente: Duplicate environment");
        });
    });

    describe("getEnvironmentById", () => {
        it("should return environment by id", async () => {
            const mockEnvironment = { id: 1, name: "Development", mnemonic: "DEV" };
            (toggleInstance.getEnvironmentById as jest.Mock).mockResolvedValue(mockEnvironment);

            const result = await getEnvironmentById(1);

            expect(result).toEqual(mockEnvironment);
            expect(toggleInstance.getEnvironmentById).toHaveBeenCalledWith(1);
        });

        it("should throw 404 error when environment not found", async () => {
            const error = new Error("Not found");
            (toggleInstance.getEnvironmentById as jest.Mock).mockRejectedValue(error);

            await expect(getEnvironmentById(999)).rejects.toThrow(GlobalError);
            await expect(getEnvironmentById(999)).rejects.toThrow("Ambiente não encontrado: Not found");
        });
    });

    describe("updateEnvironment", () => {
        it("should update an existing environment", async () => {
            const existingEnvironment = { id: 1, name: "Development", mnemonic: "DEV" };
            const updatedEnvironment = { id: 1, name: "Development Updated", mnemonic: "DVU" };
            const params = { id: 1, name: "Development Updated", mnemonic: "DVU" };

            (toggleInstance.getEnvironmentById as jest.Mock).mockResolvedValue(existingEnvironment);
            (toggleInstance.updateEnvironment as jest.Mock).mockResolvedValue(updatedEnvironment);

            const result = await updateEnvironment(params);

            expect(result).toEqual(updatedEnvironment);
            expect(toggleInstance.getEnvironmentById).toHaveBeenCalledWith(1);
            expect(toggleInstance.updateEnvironment).toHaveBeenCalledWith(1, "Development Updated", "DVU");
        });

        it("should throw 404 error when environment not found", async () => {
            const params = { id: 999, name: "Test", mnemonic: "TST" };
            (toggleInstance.getEnvironmentById as jest.Mock).mockResolvedValue(null);

            await expect(updateEnvironment(params)).rejects.toThrow(GlobalError);
            await expect(updateEnvironment(params)).rejects.toThrow("Ambiente não encontrado");
        });

        it("should throw 500 error when update returns null", async () => {
            const existingEnvironment = { id: 1, name: "Development", mnemonic: "DEV" };
            const params = { id: 1, name: "Updated", mnemonic: "UPD" };

            (toggleInstance.getEnvironmentById as jest.Mock).mockResolvedValue(existingEnvironment);
            (toggleInstance.updateEnvironment as jest.Mock).mockResolvedValue(null);

            await expect(updateEnvironment(params)).rejects.toThrow(GlobalError);
            await expect(updateEnvironment(params)).rejects.toThrow("Erro ao atualizar ambiente");
        });
    });

    describe("deleteEnvironment", () => {
        it("should delete an environment successfully", async () => {
            const mockEnvironment = { id: 1, name: "Development", mnemonic: "DEV" };
            (toggleInstance.getEnvironmentById as jest.Mock).mockResolvedValue(mockEnvironment);
            (toggleInstance.deleteEnvironment as jest.Mock).mockResolvedValue(undefined);

            const result = await deleteEnvironment(1);

            expect(result).toBe("Ambiente excluído com sucesso");
            expect(toggleInstance.getEnvironmentById).toHaveBeenCalledWith(1);
            expect(toggleInstance.deleteEnvironment).toHaveBeenCalledWith(1);
        });

        it("should throw GlobalError when deletion fails", async () => {
            const error = new Error("Cannot delete");
            (toggleInstance.getEnvironmentById as jest.Mock).mockRejectedValue(error);

            await expect(deleteEnvironment(1)).rejects.toThrow(GlobalError);
            await expect(deleteEnvironment(1)).rejects.toThrow("Erro ao excluir ambiente: Cannot delete");
        });
    });
});
