import type { Metadata } from "next";
import FaqsClient from "./faqs-client";

export const metadata: Metadata = {
  title: "FAQs | NITRUTSAV 2026",
  description:
    "Frequently asked questions for NITRUTSAV 2026, the annual cultural fest of NIT Rourkela.",
};

export default function FaqsPage() {
  return <FaqsClient />;
}
