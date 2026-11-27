import type { Metadata } from "next";
import OrderApp from "../../components/order-app";

export const metadata: Metadata = {
  title: "Order | Yakikai Unli Grill",
  description:
    "Browse Yakikai buffet tiers, drinks, and ice cream, then build your cart.",
};

export default function OrderPage() {
  return <OrderApp />;
}
