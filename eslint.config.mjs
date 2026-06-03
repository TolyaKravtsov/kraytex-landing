import { defineConfig, globalIgnores } from "eslint/config";
import next from "eslint-config-next";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import stylistic from "@stylistic/eslint-plugin";
import prettierPlugin from "eslint-plugin-prettier/recommended";
import unusedImports from "eslint-plugin-unused-imports";

const eslintConfig = defineConfig([
  ...next,
  ...nextVitals,
  ...nextTs,
  stylistic.configs.recommended,
  stylistic.configs.customize({
    indent: 2,
    quotes: "double",
    semi: true,
    jsx: true,
  }),

  // Your Custom Rules (Must be at the end to override presets)
  {
    plugins: {
      "unused-imports": unusedImports,
    },
    rules: {
      "no-debugger": "error",
      "unused-imports/no-unused-imports": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "@stylistic/max-len": [
        "error",
        { code: 120, ignoreStrings: true, ignoreTemplateLiterals: true },
      ],
      "@stylistic/object-curly-newline": [
        "error",
        { multiline: true, consistent: true },
      ],
      "@stylistic/object-property-newline": [
        "error",
        { allowAllPropertiesOnSameLine: true },
      ],
      "@stylistic/function-paren-newline": ["error", "multiline-arguments"],
      "@stylistic/function-call-argument-newline": ["error", "consistent"],
      "@stylistic/jsx-first-prop-new-line": ["error", "multiline"],
      "@stylistic/jsx-max-props-per-line": [
        "error",
        { maximum: 1, when: "multiline" },
      ],
      "@stylistic/indent": [
        "error",
        2,
        {
          FunctionDeclaration: { parameters: "first" },
          ObjectExpression: "first",
        },
      ],
    },
  },

  {
    files: [
      "**/__tests__/**/*.{ts,tsx}",
      "**/*.{test,spec}.{ts,tsx}",
      "jest.setup.ts",
      "jest.config.ts",
    ],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-require-imports": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
    },
  },

  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "dist/**",
    "node_modules/**",
    "generated/**",
    ".vercel/**",
    "prisma/migrations/**",
    "next-env.d.ts",
    "scripts/**",
  ]),

  // Runs Prettier as an ESLint rule — reports formatting differences as errors.
  // Also disables all @stylistic rules that conflict with Prettier (replaces eslint-config-prettier).
  prettierPlugin,
]);

export default eslintConfig;
