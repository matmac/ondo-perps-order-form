import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Divider } from "./Divider";

const meta = {
  component: Divider,
  decorators: [
    (Story) => (
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-inline-sm)", minHeight: "var(--size-control-md)" }}>
        <span>Cross</span>
        <Story />
        <span>20x</span>
      </div>
    ),
  ],
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = {};
export const Horizontal: Story = {
  args: { orientation: "horizontal" },
  decorators: [(Story) => <div style={{ display: "grid", gap: "var(--space-stack-sm)" }}><Story /></div>],
};
