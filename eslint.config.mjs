// @ts-check
import prettier from 'eslint-config-prettier/flat';
import withNuxt from './.nuxt/eslint.config.mjs';

export default withNuxt(
  // Отключает правила оформления, которые конфликтуют с Prettier. Должен идти последним
  prettier,
);
