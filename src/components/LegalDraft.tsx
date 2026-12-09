import { Section } from "@/components/ui/Section";
import Mascot from "@/components/Mascot";

/**
 * Placeholder legal page, no legal copy is fabricated.
 * Replace with reviewed policy text before publication.
 */
export default function LegalDraft({ title }: { title: string }) {
  return (
    <Section tone="cream" className="px-6 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <Mascot alt="" className="mx-auto h-32 w-auto" />
        <h1 className="mt-5 text-4xl font-bold">{title}</h1>
        <p className="mt-4 leading-relaxed text-charcoal-soft">
          This page is a placeholder. The {title.toLowerCase()} for Bee Manx is
          being prepared and will be published here once reviewed and approved.
          In the meantime, if you have any questions, please{" "}
          <a href="/contact" className="font-semibold text-honey-deep underline underline-offset-4">
            get in touch
          </a>
          .
        </p>
      </div>
    </Section>
  );
}
