import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import reactPlugin from 'eslint-plugin-react'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      reactPlugin.configs.flat.recommended,
      reactPlugin.configs.flat['jsx-runtime'],
    ],
    languageOptions: {
      globals: { 
	  ...globals.node, 
	  ...globals.browser, 
      },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
	'react/prop-types': 'off',
	'react/jsx-uses-vars': 'error',
	'no-unused-vars': 'error',
    }
  },
])
