import nextConfig from '@sandravela/config/eslint/next';
import tseslint from 'typescript-eslint';

export default tseslint.config(...nextConfig, {
  languageOptions: {
    parserOptions: {
      projectService: true,
      tsconfigRootDir: import.meta.dirname,
    },
  },
});
