import baseConfig from '@pjnube/prettier-config';

export default {
  ...baseConfig,
  plugins: ['prettier-plugin-tailwindcss'],
  // Ensure the Tailwind plugin resolves the local Tailwind config
  tailwindConfig: './tailwind.config.ts'
};
