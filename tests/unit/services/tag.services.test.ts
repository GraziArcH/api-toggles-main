import { toggleInstance } from "../../../src/core/framework";
import { GlobalError } from "../../../src/core/errors";
import { listTags, createTag, getTagById, updateTag, deleteTag } from "../../../src/handlers/services/tag.services";

jest.mock("../../../src/core/framework", () => ({
    toggleInstance: {
        listTags: jest.fn(),
        createTag: jest.fn(),
        getTagById: jest.fn(),
        updateTag: jest.fn(),
        deleteTag: jest.fn()
    }
}));

describe("Tag Services", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("listTags", () => {
        it("should return a list of tags", async () => {
            const mockTags = [
                { id: 1, name: "Feature A" },
                { id: 2, name: "Feature B" }
            ];

            (toggleInstance.listTags as jest.Mock).mockResolvedValue(mockTags);

            const result = await listTags();

            expect(result).toEqual(mockTags);
            expect(toggleInstance.listTags).toHaveBeenCalledTimes(1);
        });

        it("should throw GlobalError when listing fails", async () => {
            const error = new Error("Database error");
            (toggleInstance.listTags as jest.Mock).mockRejectedValue(error);

            await expect(listTags()).rejects.toThrow(GlobalError);
            await expect(listTags()).rejects.toThrow("Erro ao listar tags: Database error");
        });
    });

    describe("createTag", () => {
        it("should create a new tag", async () => {
            const newTag = { id: 3, name: "New Feature" };
            const params = { name: "New Feature" };

            (toggleInstance.createTag as jest.Mock).mockResolvedValue(newTag);

            const result = await createTag(params);

            expect(result).toEqual(newTag);
            expect(toggleInstance.createTag).toHaveBeenCalledWith("New Feature");
        });

        it("should throw GlobalError when creation fails", async () => {
            const params = { name: "Test Tag" };
            const error = new Error("Duplicate tag");
            (toggleInstance.createTag as jest.Mock).mockRejectedValue(error);

            await expect(createTag(params)).rejects.toThrow(GlobalError);
            await expect(createTag(params)).rejects.toThrow("Erro ao criar tag: Duplicate tag");
        });
    });

    describe("getTagById", () => {
        it("should return tag by id", async () => {
            const mockTag = { id: 1, name: "Feature A" };
            (toggleInstance.getTagById as jest.Mock).mockResolvedValue(mockTag);

            const result = await getTagById(1);

            expect(result).toEqual(mockTag);
            expect(toggleInstance.getTagById).toHaveBeenCalledWith(1);
        });

        it("should throw 404 error when tag not found", async () => {
            const error = new Error("Not found");
            (toggleInstance.getTagById as jest.Mock).mockRejectedValue(error);

            await expect(getTagById(999)).rejects.toThrow(GlobalError);
            await expect(getTagById(999)).rejects.toThrow("Tag não encontrada: Not found");
        });
    });

    describe("updateTag", () => {
        it("should update an existing tag", async () => {
            const existingTag = { id: 1, name: "Old Name" };
            const updatedTag = { id: 1, name: "New Name" };
            const params = { id: 1, name: "New Name" };

            (toggleInstance.getTagById as jest.Mock).mockResolvedValue(existingTag);
            (toggleInstance.updateTag as jest.Mock).mockResolvedValue(updatedTag);

            const result = await updateTag(params);

            expect(result).toEqual(updatedTag);
            expect(toggleInstance.getTagById).toHaveBeenCalledWith(1);
            expect(toggleInstance.updateTag).toHaveBeenCalledWith(1, "New Name");
        });

        it("should use existing name when name not provided", async () => {
            const existingTag = { id: 1, name: "Existing Name" };
            const params = { id: 1 };

            (toggleInstance.getTagById as jest.Mock).mockResolvedValue(existingTag);
            (toggleInstance.updateTag as jest.Mock).mockResolvedValue(existingTag);

            const result = await updateTag(params);

            expect(result).toEqual(existingTag);
            expect(toggleInstance.updateTag).toHaveBeenCalledWith(1, "Existing Name");
        });

        it("should throw 404 error when tag not found", async () => {
            const params = { id: 999, name: "Test" };
            (toggleInstance.getTagById as jest.Mock).mockResolvedValue(null);

            await expect(updateTag(params)).rejects.toThrow(GlobalError);
            await expect(updateTag(params)).rejects.toThrow("Tag não encontrada");
        });

        it("should throw 500 error when update returns null", async () => {
            const existingTag = { id: 1, name: "Test" };
            const params = { id: 1, name: "Updated" };

            (toggleInstance.getTagById as jest.Mock).mockResolvedValue(existingTag);
            (toggleInstance.updateTag as jest.Mock).mockResolvedValue(null);

            await expect(updateTag(params)).rejects.toThrow(GlobalError);
            await expect(updateTag(params)).rejects.toThrow("Erro ao recuperar detalhes da tag atualizada");
        });
    });

    describe("deleteTag", () => {
        it("should delete a tag successfully", async () => {
            const mockTag = { id: 1, name: "Feature A" };
            (toggleInstance.getTagById as jest.Mock).mockResolvedValue(mockTag);
            (toggleInstance.deleteTag as jest.Mock).mockResolvedValue(undefined);

            const result = await deleteTag(1);

            expect(result).toBe("Tag excluída com sucesso");
            expect(toggleInstance.getTagById).toHaveBeenCalledWith(1);
            expect(toggleInstance.deleteTag).toHaveBeenCalledWith(1);
        });

        it("should throw 404 error when tag not found", async () => {
            (toggleInstance.getTagById as jest.Mock).mockResolvedValue(null);

            await expect(deleteTag(999)).rejects.toThrow(GlobalError);
            await expect(deleteTag(999)).rejects.toThrow("Tag não encontrada");
        });

        it("should throw GlobalError when deletion fails", async () => {
            const mockTag = { id: 1, name: "Feature A" };
            const error = new Error("Cannot delete");

            (toggleInstance.getTagById as jest.Mock).mockResolvedValue(mockTag);
            (toggleInstance.deleteTag as jest.Mock).mockRejectedValue(error);

            await expect(deleteTag(1)).rejects.toThrow(GlobalError);
            await expect(deleteTag(1)).rejects.toThrow("Erro ao excluir tag: Cannot delete");
        });
    });
});
