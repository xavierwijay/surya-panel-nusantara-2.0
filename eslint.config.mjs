import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import globals from "globals";
import ts from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig(
  { ignores: ["dist/**", ".astro/**"] },
  {
    files: ["**/*.mjs"],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  { files: ["**/*.ts"], extends: [js.configs.recommended, ts.configs.recommended] },
  ...astro.configs.recommended,
  { files: ["**/*.astro"], languageOptions: { parserOptions: { parser: ts.parser } } },
);
