import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useArgs } from "storybook/preview-api";
import { Tabs, type TabsProps } from "./Tabs";

const meta = {
  component: Tabs,
  args: {
    "aria-label": "Order type",
    items: [
      { value: "market", label: "Market" },
      { value: "limit", label: "Limit" },
      { value: "stop", label: "Stop" },
    ],
    value: "market",
    onValueChange: () => {},
  },
  render: function Render(args) {
    const [, update] = useArgs<TabsProps>();
    return <Tabs {...args} onValueChange={(value) => update({ value })} />;
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Stretch: Story = { args: { stretch: true } };
export const DisabledItem: Story = {
  args: {
    items: [
      { value: "market", label: "Market" },
      { value: "limit", label: "Limit" },
      { value: "stop", label: "Stop", disabled: true },
    ],
  },
};
