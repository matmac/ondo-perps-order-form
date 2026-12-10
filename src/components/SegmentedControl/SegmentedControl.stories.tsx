import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useArgs } from "storybook/preview-api";
import { SegmentedControl, type SegmentedControlProps } from "./SegmentedControl";

const meta = {
  component: SegmentedControl,
  args: {
    "aria-label": "Side",
    options: [
      { value: "long", label: "Long" },
      { value: "short", label: "Short" },
    ],
    value: "long",
    onValueChange: () => {},
  },
  render: function Render(args) {
    const [, update] = useArgs<SegmentedControlProps>();
    return <SegmentedControl {...args} onValueChange={(value) => update({ value })} />;
  },
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};
export const LongShort: Story = { args: { tones: ["success", "danger"] } };
