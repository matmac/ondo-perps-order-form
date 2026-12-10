import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useArgs } from "storybook/preview-api";
import { Slider, type SliderProps } from "./Slider";

const meta = {
  component: Slider,
  args: { "aria-label": "Size, percent of available", value: 25, onValueChange: () => {} },
  render: function Render(args) {
    const [, update] = useArgs<SliderProps>();
    return <Slider {...args} aria-valuetext={`${args.value}%`} onValueChange={(value) => update({ value })} />;
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Long: Story = {};
export const Short: Story = { args: { tone: "danger" } };
export const Disabled: Story = { args: { value: 50, disabled: true } };
