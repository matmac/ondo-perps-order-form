import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "../Badge/Badge";
import { LabelValueRow } from "./LabelValueRow";

const meta = {
  component: LabelValueRow,
  args: { label: "Order value", value: "$3,421.03" },
  argTypes: { value: { control: "text" }, labelAddon: { control: false } },
  // A row is a <dt>/<dd> pair, so it needs a <dl>.
  decorators: [(Story) => <dl><Story /></dl>],
} satisfies Meta<typeof LabelValueRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Small: Story = { args: { size: "sm", label: "Available to trade", value: "$1,250.00" } };
export const Muted: Story = { args: { size: "sm", label: "Current position", value: "–", tone: "muted" } };
export const Success: Story = { args: { label: "Net position", value: "Long 0.0500 BTC", tone: "success" } };
export const Danger: Story = { args: { label: "Net position", value: "Short 0.0500 BTC", tone: "danger" } };
export const WithAddon: Story = { args: { label: "Fee (0.0158%)", labelAddon: <Badge tone="discovery">55% off</Badge>, value: "$0.54" } };
export const WithAction: Story = {
  args: { label: "Slippage", onLabelClick: () => {}, secondary: "Est. 0%", value: "Max 8%", action: { icon: "pencil-box", label: "Edit slippage" } },
};
