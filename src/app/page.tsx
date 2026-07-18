import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Playground } from "@/components/sections/playground";
import { Privacy } from "@/components/sections/privacy";
import { Architecture } from "@/components/sections/architecture";
import { SecretsGrid } from "@/components/sections/secrets-grid";
import { Comparison } from "@/components/sections/comparison";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <Playground />
        <Privacy />
        <Architecture />
        <SecretsGrid />
        <Comparison />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
