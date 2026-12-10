import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Icon, type IconName } from "./Icon";
import { icons } from "./icons";

const names = Object.keys(icons) as IconName[];

const meta = {
  component: Icon,
  args: { name: "info", size: "md" },
  argTypes: { name: { control: "select", options: names } },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllIcons: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-inline-sm)", color: "var(--color-fg-secondary)" }}>
      {names.map((n) => (
        <span key={n} title={n}>
          <Icon {...args} name={n} />
        </span>
      ))}
    </div>
  ),
};
