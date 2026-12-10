import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  component: Button,
  args: { children: "Long BTC", tone: "success" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const PrimaryDanger: Story = { args: { tone: "danger", children: "Short BTC" } };
export const PrimaryNeutral: Story = { args: { tone: "neutral", children: "Connect wallet" } };
export const Disabled: Story = { args: { disabled: true, children: "Enter an amount" } };
export const Loading: Story = { args: { loading: true } };
export const Secondary: Story = { args: { variant: "secondary", tone: undefined, children: "20x", iconEnd: "drop-down" } };
export const Tertiary: Story = { args: { variant: "tertiary", tone: undefined, children: "Edit", iconStart: "pencil-box" } };
export const IconOnly: Story = {
  args: { variant: "tertiary", tone: undefined, children: undefined, iconStart: "adjust", "aria-label": "Slippage settings" },
};
export const IconOnlyXs: Story = {
  args: { variant: "tertiary", tone: undefined, size: "xs", children: undefined, iconStart: "switch", "aria-label": "Switch unit" },
};
