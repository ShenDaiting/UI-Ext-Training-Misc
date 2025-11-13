import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { resolve } from 'path';
import { ModuleFederationPlugin } from '@module-federation/enhanced/rspack';

export default defineConfig({
  server: {
    port: 8096,
    strictPort: true
  },
  dev: {
    assetPrefix: 'http://localhost:8096'
  },
  output: {
    assetPrefix: '/static/ui/training/misc/'
  },
  tools: {
    rspack: (config, { appendPlugins }) => {
      config.output!.uniqueName = 'ui-training-misc';
      appendPlugins([
        new ModuleFederationPlugin({
          name: 'ui-training-misc',
          exposes: {
            '.': './src/module-entry.ts',
            './extension': './extension.json'
          },
          library: {
            type: 'global',
            name: 'ui-training-misc'
          },
          shared: {
            react: { singleton: true, requiredVersion: false },
            'react-dom': { singleton: true, requiredVersion: false },
            '@pjnube/control-spi': { singleton: true }
          },
          dts: false
        })
      ]);
    }
  },
  source: {
    entry: {
      index: './src/index.tsx'
    },
    decorators: {
      version: 'legacy'
    },
    alias: {
      '@misc': resolve(__dirname, './src')
    }
  },
  plugins: [pluginReact()]
});
