import type { Metadata } from "next";
import LegalDraft from "@/components/LegalDraft";

export const metadata: Metadata = { title: "Privacy Policy" };
export default function Page() {
  return <LegalDraft title="Privacy Policy" />;
}
