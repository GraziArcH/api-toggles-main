import { envInstance } from "../../../../src/core/framework";

// Mock framework
jest.mock("../../../../src/core/framework", () => ({
    envInstance: {
        get: jest.fn()
    }
}));

describe("Environment Configuration", () => {
    let originalConsoleError: any;
    let originalProcessExit: any;
    let consoleErrorMock: jest.Mock;

    beforeEach(() => {
        // Save originals
        originalConsoleError = console.error;
        originalProcessExit = process.exit;

        // Create new mocks for each test
        consoleErrorMock = jest.fn();
        console.error = consoleErrorMock;

        // Mock process.exit to prevent actual exit
        process.exit = jest.fn() as any;

        // Reset module cache to ensure fresh state
        jest.resetModules();
        jest.clearAllMocks();

        // Re-mock the framework after resetting modules
        jest.mock("../../../../src/core/framework", () => ({
            envInstance: {
                get: jest.fn()
            }
        }));
    });

    afterEach(() => {
        // Restore originals
        console.error = originalConsoleError;
        process.exit = originalProcessExit;
    });

    it("should load all required environment variables", async () => {
        // Setup mock responses for environment variables
        const mockEnvVars: { [key: string]: string } = {
            VAULT_URL: "https://vault.example.com",
            VAULT_ROLE_NAME: "test-role",
            VAULT_TOKEN: "test-token",
            VAULT_ENV: "test",
            PG_DB_HOST: "localhost",
            PG_DB_USER: "user",
            PG_DB_PWD: "password",
            PG_DB_PORT: "5432",
            PG_DB_SSL: "true",
            TOG_PG_DB_DATABASE: "toggles",
            LOGSTASH_HOST: "logstash.example.com",
            LOGSTASH_MAX_CONNECT_RETRIES: "5",
            LOGSTASH_NODE_NAME: "node1",
            LOGSTASH_PASSWORD: "password",
            LOGSTASH_PORT: "5044",
            LOGSTASH_SSL_ENABLE: "true",
            LOGSTASH_USER: "user",
            REDIS_HOST: "localhost",
            REDIS_PORT: "6379",
            REDIS_SSL: "true",
            REDIS_USER: "user",
            REDIS_PASSWORD: "password",
            API_TOGGLES_PORT: "3000"
        };

        // Get fresh mocked module
        const { envInstance: mockEnvInstance } = require("../../../../src/core/framework");

        // Mock envInstance.get to return values from mockEnvVars
        mockEnvInstance.get.mockImplementation((key: string) => {
            return Promise.resolve(mockEnvVars[key] || null);
        });

        // Import in isolation
        const { getEnvVariables } = require("../../../../src/core/configuration/ensure-envs");

        // Call the function
        const result = await getEnvVariables();

        // Verify results - matching the actual implementation
        expect(result).toHaveProperty("vaultUrl", "https://vault.example.com");
        expect(result).toHaveProperty("vaultRoleName", "test-role");
        expect(result).toHaveProperty("vaultToken", "test-token");
        expect(result).toHaveProperty("vaultEnv", "test");
        expect(result).toHaveProperty("postgresUser", "user");
        expect(result).toHaveProperty("postgresPassword", "password");
        expect(result).toHaveProperty("postgresHost", "localhost");
        expect(result).toHaveProperty("postgresPort", "5432");
        expect(result).toHaveProperty("postgresSsl", "true");
        expect(result).toHaveProperty("toggPgDbDatabase", "toggles");
        expect(result).toHaveProperty("logstashHost", "logstash.example.com");
        expect(result).toHaveProperty("logstashMaxConnectRetries", "5");
        expect(result).toHaveProperty("logstashNodeName", "node1");
        expect(result).toHaveProperty("logstashPassword", "password");
        expect(result).toHaveProperty("logstashPort", "5044");
        expect(result).toHaveProperty("logstashSslEnable", "true");
        expect(result).toHaveProperty("logstashUser", "user");
        expect(result).toHaveProperty("redisHost", "localhost");
        expect(result).toHaveProperty("redisPort", "6379");
        expect(result).toHaveProperty("redisSsl", "true");
        expect(result).toHaveProperty("redisUser", "user");
        expect(result).toHaveProperty("redisPassword", "password");
        expect(result).toHaveProperty("apiTogglesPort", "3000");

        // Verify that special env variables were requested with useEnvOnly: true
        expect(mockEnvInstance.get).toHaveBeenCalledWith("VAULT_URL", { useEnvOnly: true });
        expect(mockEnvInstance.get).toHaveBeenCalledWith("VAULT_ROLE_NAME", { useEnvOnly: true });
        expect(mockEnvInstance.get).toHaveBeenCalledWith("VAULT_TOKEN", { useEnvOnly: true });
        expect(mockEnvInstance.get).toHaveBeenCalledWith("VAULT_ENV", { useEnvOnly: true });

        // Verify that regular env variables were requested with default options
        expect(mockEnvInstance.get).toHaveBeenCalledWith("PG_DB_HOST", {});

        // Verify no errors were logged
        expect(consoleErrorMock).not.toHaveBeenCalled();
    });

    it("should log error when a required environment variable is missing", async () => {
        // Get fresh mocked module
        const { envInstance: mockEnvInstance } = require("../../../../src/core/framework");

        // Mock to return null for VAULT_URL
        mockEnvInstance.get.mockImplementation((key: string) => {
            return Promise.resolve(key === "VAULT_URL" ? null : "some-value");
        });

        // Import getEnvVariables
        const { getEnvVariables } = require("../../../../src/core/configuration/ensure-envs");

        // Call the function - process.exit is mocked so it won't actually exit
        await getEnvVariables();

        // Verify console.error was called with the correct message
        expect(consoleErrorMock).toHaveBeenCalledWith("A variável de ambiente VAULT_URL está faltando.");
    });

    it("should only load environment variables once", async () => {
        // Get fresh mocked module
        const { envInstance: mockEnvInstance } = require("../../../../src/core/framework");

        // Mock to always return a value
        mockEnvInstance.get.mockResolvedValue("test-value");

        // Import getEnvVariables
        const { getEnvVariables } = require("../../../../src/core/configuration/ensure-envs");

        // Call getEnvVariables twice
        await getEnvVariables();
        const firstCallCount = mockEnvInstance.get.mock.calls.length;

        await getEnvVariables();
        const secondCallCount = mockEnvInstance.get.mock.calls.length;

        // Verify envInstance.get was called on first invocation
        expect(firstCallCount).toBeGreaterThan(0);

        // Verify envInstance.get was not called again on second invocation
        expect(secondCallCount).toEqual(firstCallCount);

        // Verify no errors
        expect(consoleErrorMock).not.toHaveBeenCalled();
    });
});
