import js from "@eslint/js";
import tsEslint from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import prettier from "eslint-plugin-prettier";

/** @type {import('eslint').Linter.Config[]} */
export default [
    {
        ignores: [
            "**/*.d.ts",
            "**/*.interface.ts",
            "**/*.schema.ts",
            "**/index.ts",
            "**/test.ts",
            "**/__tests__/**",
            "**/tests/**",
            "**/coverage/**",
            "**/dist/**",
            "**/node_modules/**",
            "**/build/**"
        ]
    },
    // Apply to all JavaScript and TypeScript files
    {
        files: ["**/*.{js,mjs,cjs,ts,tsx}"],
        languageOptions: {
            ecmaVersion: 12,
            sourceType: "module",
            parser: tsParser,
            globals: {
                console: "readonly",
                process: "readonly",
                setTimeout: "readonly",
                __dirname: "readonly",
                require: "readonly"
            }
        },
        plugins: {
            "@typescript-eslint": tsEslint,
            prettier: prettier
        },
        rules: {
            ...js.configs.recommended.rules,
            ...tsEslint.configs.recommended.rules,
            semi: ["error", "always"],
            quotes: ["error", "double"],
            "comma-dangle": ["error", "never"],
            "prettier/prettier": [
                "error",
                {
                    semi: true,
                    trailingComma: "none",
                    singleQuote: false,
                    printWidth: 120,
                    tabWidth: 4
                }
            ]
        }
    },
    // TypeScript-specific rules
    {
        files: ["**/*.{ts,tsx}"],
        rules: {
            "@typescript-eslint/no-unused-vars": "warn",
            "@typescript-eslint/explicit-module-boundary-types": "off",
            "@typescript-eslint/no-explicit-any": "warn"
        },
        ignores: [
            "**/*.d.ts", // Ignore TypeScript declaration files
            "**/*.interface.ts", // Ignore interface files
            "**/*.schema.ts", // Ignore schema files
            "**/index.ts", // Ignore index files
            "**/test.ts", // Ignore test files
            "**/__tests__/**", // Ignore test directories
            "**/tests/**", // Ignore tests directories
            "**/coverage/**", // Ignore coverage directories
            "**/dist/**", // Ignore distribution directories
            "**/node_modules/**", // Ignore node_modules
            "**/build/**" // Ignore build directories
        ]
    }
];
