import type { Preview } from "@storybook/nextjs-vite";
import { useEffect } from "react";
import { themes } from "storybook/theming";
import { Geist_Mono, Inter } from "next/font/google";
import "../src/app/globals.css";

// Same fonts as src/app/layout.tsx: the token font stacks point at these variables.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: "500" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], weight: "500" });

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    // The app is dark only; globals.css paints the body, so the addon backgrounds stay off.
    backgrounds: { disabled: true },
    controls: { expanded: true },
    docs: { theme: themes.dark },
  },
  // Semantic · Theme mode, the same attribute ThemeSwitch sets on <html>.
  globalTypes: {
    theme: {
      description: "Semantic · Theme mode",
      toolbar: { title: "Theme", icon: "paintbrush", items: ["classic", "modern"], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: "classic" },
  decorators: [
    (Story, { globals }) => {
      useEffect(() => {
        const root = document.documentElement;
        root.classList.add(inter.variable, geistMono.variable);
        if (globals.theme === "modern") root.dataset.theme = "modern";
        else delete root.dataset.theme;
      }, [globals.theme]);
      return (
        <div style={{ maxWidth: "var(--size-container-md)" }}>
          <Story />
        </div>
      );
    },
  ],
};

export default preview;
