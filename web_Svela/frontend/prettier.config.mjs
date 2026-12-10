import basePrettier from '@sandravela/config/prettier';

/** @type {import('prettier').Config} */
const config = {
  ...basePrettier,
  plugins: ['prettier-plugin-tailwindcss'],
};

export default config;
