import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useArgs } from "storybook/preview-api";
import { ToggleGroup, type ToggleGroupProps } from "./ToggleGroup";

const meta = {
  component: ToggleGroup,
  args: {
    "aria-label": "Size unit",
    items: [
      { value: "BTC", label: "BTC" },
      { value: "USD", label: "USD" },
    ],
    value: "USD",
    onValueChange: () => {},
  },
  render: function Render(args) {
    const [, update] = useArgs<ToggleGroupProps>();
    return <ToggleGroup {...args} onValueChange={(value) => update({ value })} />;
  },
} satisfies Meta<typeof ToggleGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
