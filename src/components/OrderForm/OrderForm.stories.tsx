import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { account, markets } from "@/lib/order";
import { OrderForm } from "./OrderForm";

const meta = {
  component: OrderForm,
  args: {
    market: markets[0],
    account: { availableBalance: account.availableBalance },
    // Stand-in for the exchange's response time, as in the playground.
    onPlaceOrder: () => new Promise((done) => setTimeout(done, 1600)),
  },
  argTypes: { market: { options: markets.map((m) => m.symbol), mapping: Object.fromEntries(markets.map((m) => [m.symbol, m])) } },
  // initial is read once on mount, so a new market remounts the form.
  render: (args) => <OrderForm key={args.market.symbol} {...args} />,
} satisfies Meta<typeof OrderForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Short: Story = { args: { initial: { side: "short", size: 0.05 } } };
export const WithTpSl: Story = { args: { initial: { side: "long", size: 0.05, takeProfit: 72000, stopLoss: 65000 } } };
export const SignedOut: Story = { args: { account: null } };
export const NoFunds: Story = { args: { account: { availableBalance: 0 } } };
export const MarketClosed: Story = { args: { marketOpen: false } };
