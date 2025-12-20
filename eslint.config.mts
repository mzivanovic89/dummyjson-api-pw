import { defineConfig } from 'eslint/config';
import { includeIgnoreFile } from '@eslint/compat';
import * as eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import { join } from 'node:path';

const gitIgnorePath = join(process.cwd(), '.gitignore');

export default defineConfig([
  includeIgnoreFile(gitIgnorePath),
  eslint.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true
      }
    }
  },
  {
    files: ['tests/**'],
    extends: [playwright.configs['flat/recommended']]
  }
]);
