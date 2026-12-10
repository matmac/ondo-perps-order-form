import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "../Badge/Badge";
import { LabelValueRow } from "../LabelValueRow/LabelValueRow";
import { DetailsList } from "./DetailsList";

const meta = {
  component: DetailsList,
  args: {
    "aria-label": "Order details",
    children: (
      <>
        <LabelValueRow label="Order value" value="$3,421.03" />
        <LabelValueRow label="Est. price" value="$68,420.5" />
        <LabelValueRow label="Net position" value="Long 0.0500 BTC" tone="success" />
        <LabelValueRow label="Margin required" value="$171.05" />
        <LabelValueRow label="Est. liquidation price" value="$65,000.5" />
        <LabelValueRow label="Fee (0.0158%)" labelAddon={<Badge tone="discovery">55% off</Badge>} value="$0.54" />
        <LabelValueRow label="Slippage" onLabelClick={() => {}} secondary="Est. 0%" value="Max 8%" action={{ icon: "pencil-box", label: "Edit slippage" }} />
      </>
    ),
  },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof DetailsList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
