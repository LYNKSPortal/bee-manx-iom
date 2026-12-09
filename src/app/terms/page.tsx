import type { Metadata } from "next";
import LegalDraft from "@/components/LegalDraft";

export const metadata: Metadata = { title: "Terms & Conditions" };
export default function Page() {
  return <LegalDraft title="Terms & Conditions" />;
}
