import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Book a Demo",
  description: site.bookCta.subheadline,
  alternates: {
    canonical: "/book",
  },
};

export default function BookPage() {
  return (
    <Container className="py-32">
      <SectionHeading
        headline={site.bookCta.headline}
        subheadline={site.bookCta.subheadline}
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="rounded-[1.25rem] border border-line bg-bg-elev p-8">
          <h3 className="text-display text-xl font-semibold">Call the demo line</h3>
          <p className="mt-4 text-muted">
            Hear Milvow answer, book, and recover — live.
          </p>
          <Button href={site.demoNumberHref} className="mt-6">
            {site.demoNumber}
          </Button>
        </div>

        <div className="rounded-[1.25rem] border border-line bg-bg-elev p-8">
          <h3 className="text-display text-xl font-semibold">Book a walkthrough</h3>
          <p className="mt-4 text-muted">
            Short form — full booking flow ships in the Book CTA section.
          </p>
          <Button href={site.bookingUrl} variant="secondary" className="mt-6">
            Open calendar
          </Button>
        </div>
      </div>
    </Container>
  );
}
