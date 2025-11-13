import type { Config } from 'tailwindcss';
import baseConfig from '@pjnube/tailwind-config/web';

import path from 'path';

const flexSdkPath = path.join(__dirname, 'node_modules/@pjnube/flex-sdk');
const flexUiPath = path.join(__dirname, 'node_modules/@pjnube/flex-ui');

export default {
  // We need to append the path to the UI and flex sdk packages to the content array so that
  // those classes are included correctly.
  content: [...baseConfig.content, `${flexSdkPath}/**/*.{ts,tsx}`, `${flexUiPath}/**/*.{ts,tsx}`],
  presets: [baseConfig]
} satisfies Config;
