import type { StorybookConfig } from "@storybook/react-webpack5";
import { STORYBOOK_BASE_PATH } from "./basePath";

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: [
    "@storybook/addon-essentials",
    "@storybook/addon-links",
    "@storybook/addon-interactions",
    "@storybook/preset-create-react-app",
  ],
  framework: {
    name: "@storybook/react-webpack5",
    options: {},
  },
  staticDirs: ["../public"],
  docs: {
    autodocs: "tag",
  },
  core: {
    disableTelemetry: true,
  },
  async managerWebpack(config) {
    if (STORYBOOK_BASE_PATH && STORYBOOK_BASE_PATH !== "/") {
      config.output = {
        ...config.output,
        publicPath: STORYBOOK_BASE_PATH,
      };
    }
    return config;
  },
  async webpackFinal(config) {
    if (STORYBOOK_BASE_PATH && STORYBOOK_BASE_PATH !== "/") {
      config.output = {
        ...config.output,
        publicPath: STORYBOOK_BASE_PATH,
      };
    }
    return config;
  },
};

export default config;
