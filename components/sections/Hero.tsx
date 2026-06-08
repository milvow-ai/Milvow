"use client";

import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-32 lg:pb-32 lg:pt-40">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-12">
          <RevealGroup className="max-w-xl">
            <RevealItem>
              <h1 className="text-display text-balance text-[clamp(2.5rem,6vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-text">
                {site.hero.headline}
              </h1>
            </RevealItem>

            <RevealItem>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
                {site.hero.subheadline}
              </p>
            </RevealItem>

            <RevealItem>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button href="/book" size="lg">
                  {site.hero.primaryCta}
                </Button>
                <Button href="#how-it-works" variant="secondary" size="lg">
                  {site.hero.secondaryCta}
                </Button>
              </div>
            </RevealItem>

            <RevealItem>
              <p className="mt-8 text-sm text-muted-2">{site.hero.trustLine}</p>
            </RevealItem>
          </RevealGroup>

          <Reveal delay={0.1} className="lg:justify-self-end">
            <HeroVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
