import { config } from "dotenv";
import { envInstance } from "../framework";

config();

const requiredEnvVariables = [
    "VAULT_URL",
    "VAULT_ROLE_NAME",
    "VAULT_TOKEN",
    "VAULT_ENV",
    "PG_DB_HOST",
    "PG_DB_USER",
    "PG_DB_PWD",
    "PG_DB_PORT",
    "PG_DB_SSL",
    "TOG_PG_DB_DATABASE",
    "LOGSTASH_HOST",
    "LOGSTASH_MAX_CONNECT_RETRIES",
    "LOGSTASH_NODE_NAME",
    "LOGSTASH_PASSWORD",
    "LOGSTASH_PORT",
    "LOGSTASH_SSL_ENABLE",
    "LOGSTASH_USER",
    "REDIS_HOST",
    "REDIS_PORT",
    "REDIS_SSL",
    "REDIS_USER",
    "REDIS_PASSWORD",
    "API_TOGGLES_PORT"
];

const specialEnvVariables = ["VAULT_URL", "VAULT_ROLE_NAME", "VAULT_TOKEN", "VAULT_ENV"];

const envVariables: {
    [key: string]: string;
} = {};
let isEnvVariablesLoaded = false;

const getEnvVariable = async (variable: string, testing = false): Promise<string> => {
    if (!envVariables[variable]) {
        const options = specialEnvVariables.includes(variable) ? { useEnvOnly: true } : {};
        const value = await envInstance.get(variable, options);
        if (!value) {
            console.error(`A variável de ambiente ${variable} está faltando.`);
            if (testing) {
                return null;
            } else {
                process.exit(1);
            }
        }
        envVariables[variable] = value;
    }
    return envVariables[variable];
};

const loadEnvVariables = async (testing = false) => {
    for (const variable of requiredEnvVariables) {
        await getEnvVariable(variable, testing);
    }
    isEnvVariablesLoaded = true;
};

export const getEnvVariables = async (testing = false) => {
    if (!isEnvVariablesLoaded) {
        await loadEnvVariables(testing);
    }
    return {
        vaultUrl: envVariables["VAULT_URL"],
        vaultRoleName: envVariables["VAULT_ROLE_NAME"],
        vaultToken: envVariables["VAULT_TOKEN"],
        vaultEnv: envVariables["VAULT_ENV"],
        postgresUser: envVariables["PG_DB_USER"],
        postgresPassword: envVariables["PG_DB_PWD"],
        postgresHost: envVariables["PG_DB_HOST"],
        postgresPort: envVariables["PG_DB_PORT"],
        postgresSsl: envVariables["PG_DB_SSL"],
        toggPgDbDatabase: envVariables["TOG_PG_DB_DATABASE"],
        logstashHost: envVariables["LOGSTASH_HOST"],
        logstashMaxConnectRetries: envVariables["LOGSTASH_MAX_CONNECT_RETRIES"],
        logstashNodeName: envVariables["LOGSTASH_NODE_NAME"],
        logstashPassword: envVariables["LOGSTASH_PASSWORD"],
        logstashPort: envVariables["LOGSTASH_PORT"],
        logstashSslEnable: envVariables["LOGSTASH_SSL_ENABLE"],
        logstashUser: envVariables["LOGSTASH_USER"],
        redisHost: envVariables["REDIS_HOST"],
        redisPort: envVariables["REDIS_PORT"],
        redisSsl: envVariables["REDIS_SSL"],
        redisUser: envVariables["REDIS_USER"],
        redisPassword: envVariables["REDIS_PASSWORD"],
        apiTogglesPort: envVariables["API_TOGGLES_PORT"]
    };
};
