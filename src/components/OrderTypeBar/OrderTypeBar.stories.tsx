import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useArgs } from "storybook/preview-api";
import { OrderTypeBar, type OrderTypeBarProps } from "./OrderTypeBar";

const meta = {
  component: OrderTypeBar,
  args: {
    orderTypes: [
      { value: "market", label: "Market" },
      { value: "limit", label: "Limit" },
      { value: "stop", label: "Stop" },
    ],
    value: "market",
    onValueChange: () => {},
    marginMode: "Cross",
    leverage: 20,
  },
  render: function Render(args) {
    const [, update] = useArgs<OrderTypeBarProps>();
    return <OrderTypeBar {...args} onValueChange={(value) => update({ value })} />;
  },
} satisfies Meta<typeof OrderTypeBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
