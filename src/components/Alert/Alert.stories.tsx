import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Alert } from "./Alert";

const meta = {
  component: Alert,
  args: { children: "Price moved 1.2% from the mark. Check the price before you place the order." },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Warning: Story = {};
export const Danger: Story = {
  args: { tone: "danger", children: "Not enough margin for this order.", action: { label: "Deposit", onClick: () => {} } },
};
export const Info: Story = { args: { tone: "info", children: "Limit orders rest on the book until filled or cancelled." } };
