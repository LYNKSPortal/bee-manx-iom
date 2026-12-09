import type { Metadata } from "next";
import LegalDraft from "@/components/LegalDraft";

export const metadata: Metadata = { title: "Cookie Policy" };
export default function Page() {
  return <LegalDraft title="Cookie Policy" />;
}
