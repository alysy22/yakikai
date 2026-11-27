import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter, SiteHeader } from "../components/site";

export const metadata: Metadata = {
  title: "Yakikai Unli Grill | Grill · Refill · Repeat",
  description:
    "Explore Yakikai Unli Grill’s unlimited Korean–Japanese fusion menu, FAQs, and visit information in Quezon City.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><SiteHeader /><main>{children}</main><SiteFooter /></body>
    </html>
  );
}
