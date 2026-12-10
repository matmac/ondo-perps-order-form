import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Label } from "./Label";

const meta = {
  component: Label,
  args: { children: "Available to trade" },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: "var(--space-inline-sm)" }}>
      {(["subdued", "default", "muted", "success", "danger"] as const).map((t) => (
        <Label key={t} {...args} tone={t}>
          {t}
        </Label>
      ))}
    </div>
  ),
};

export const Small: Story = { args: { size: "sm", tone: "default" } };
export const Numeric: Story = { args: { numeric: true, tone: "default", children: "$68,420.5" } };
export const Trigger: Story = { args: { trigger: true, tabIndex: 0, children: "Est. liquidation price" } };
