import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useArgs } from "storybook/preview-api";
import { Button } from "../Button/Button";
import { ToggleGroup } from "../ToggleGroup/ToggleGroup";
import { Input, type InputProps } from "./Input";

const meta = {
  component: Input,
  args: { label: "Size", value: "", onValueChange: () => {}, unit: "USD" },
  argTypes: { trailing: { control: false }, helper: { control: "text" } },
  render: function Render(args) {
    const [, update] = useArgs<InputProps>();
    return <Input {...args} onValueChange={(value) => update({ value })} />;
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithHelper: Story = { args: { helper: "Available 1,250.00 USD" } };
export const Medium: Story = {
  args: { label: "Limit price", size: "md", value: "68420.5", trailing: <Button variant="tertiary" aria-label="Use mid price">Mid</Button> },
};
export const WithToggle: Story = {
  args: {
    unit: undefined,
    trailing: <ToggleGroup aria-label="Size unit" items={[{ value: "BTC", label: "BTC" }, { value: "USD", label: "USD" }]} value="USD" onValueChange={() => {}} />,
  },
};
export const WithError: Story = { args: { value: "5000", status: "error", helper: "Not enough margin. Max 1,250.00 USD" } };
export const Disabled: Story = { args: { label: "Trigger price", size: "md", disabled: true } };
