import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useArgs } from "storybook/preview-api";
import { Switch, type SwitchProps } from "./Switch";

const meta = {
  component: Switch,
  args: { "aria-label": "Reduce only", checked: false, onCheckedChange: () => {} },
  render: function Render(args) {
    const [, update] = useArgs<SwitchProps>();
    return <Switch {...args} onCheckedChange={(checked) => update({ checked })} />;
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const On: Story = { args: { checked: true } };
export const Disabled: Story = { args: { disabled: true } };
