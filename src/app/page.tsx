import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Privacy } from "@/components/sections/privacy";
import { Architecture } from "@/components/sections/architecture";

const Playground = dynamic(
  () => import("@/components/sections/playground").then((m) => m.Playground),
  {
    loading: () => (
      <section className="band-ink section-pad" aria-hidden>
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="h-[26rem] animate-pulse rounded-md bg-ink-bg-raised sm:h-[30rem]" />
        </div>
      </section>
    ),
  },
);

const SecretsGrid = dynamic(
  () => import("@/components/sections/secrets-grid").then((m) => m.SecretsGrid),
);

const Comparison = dynamic(
  () => import("@/components/sections/comparison").then((m) => m.Comparison),
);

const Faq = dynamic(() => import("@/components/sections/faq").then((m) => m.Faq));

const FinalCta = dynamic(
  () => import("@/components/sections/final-cta").then((m) => m.FinalCta),
);

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <HowItWorks />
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
