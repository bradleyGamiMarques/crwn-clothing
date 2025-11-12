import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import stylistic from "@stylistic/eslint-plugin";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // 1) Global ignores
  {
    ignores: ["dist"],
  },

  // 2) JS / JSX rules
  {
    files: ["**/*.{js,jsx}"],

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
      "@stylistic": stylistic,
    },

    rules: {
      // Base ESLint recommended
      ...js.configs.recommended.rules,

      // React Hooks recommended
      ...reactHooks.configs["recommended-latest"].rules,

      // React Refresh recommended
      ...reactRefresh.configs.vite.rules,

      // Your custom rules
      "no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z_]" }],

      // Semicolons (this is the one we care about)
      "@stylistic/semi": ["error", "always"],
    },
  },
]);
