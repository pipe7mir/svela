import nestConfig from '@sandravela/config/eslint/nest';
import tseslint from 'typescript-eslint';

export default tseslint.config(...nestConfig, {
  languageOptions: {
    parserOptions: {
      projectService: true,
      tsconfigRootDir: import.meta.dirname,
    },
  },
});
