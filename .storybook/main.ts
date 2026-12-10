import type { StorybookConfig } from "@storybook/nextjs-vite";

const config: StorybookConfig = {
  framework: "@storybook/nextjs-vite",
  stories: [{ directory: "../src/components", titlePrefix: "Components" }],
  addons: ["@storybook/addon-docs"],
  staticDirs: ["../public"],
};

export default config;
