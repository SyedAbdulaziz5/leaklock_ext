import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Privacy } from "@/components/sections/privacy";
import { Architecture } from "@/components/sections/architecture";

const Playground = dynamic(
  () => import("@/components/sections/playground").then((m) => m.Playground),
  {
    loading: () => (
      <section className="py-16 sm:py-24 lg:py-28" aria-hidden>
        <div className="mx-auto max-w-[1120px] px-5 sm:px-6 lg:px-8">
          <div className="bg-ink/90 h-[26rem] animate-pulse rounded-[14px] sm:h-[30rem]" />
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
