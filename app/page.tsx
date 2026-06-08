import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { RevenueStory } from "@/components/sections/RevenueStory";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Guardian } from "@/components/sections/Guardian";
import { Proof } from "@/components/sections/Proof";
import { Pricing } from "@/components/sections/Pricing";
import { Guarantee } from "@/components/sections/Guarantee";
import { BookCta } from "@/components/sections/BookCta";
import { Faq } from "@/components/sections/Faq";
import { Container } from "@/components/layout/Container";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Container>
        <Problem />
        <RevenueStory />
        <HowItWorks />
        <Guardian />
        <Proof />
        <Pricing />
        <Guarantee />
        <BookCta />
        <Faq />
      </Container>
    </>
  );
}
