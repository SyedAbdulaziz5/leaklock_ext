import { GithubIcon } from "@/components/icons/github-icon";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/shared/container";
import { navLinks, siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-border/70 py-12 sm:py-14">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between sm:gap-12">
        <div className="max-w-[17rem]">
          <Logo />
          <p className="mt-3.5 text-[13px] leading-[1.6] text-muted-foreground">
            {siteConfig.description}
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Footer">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex size-8 items-center justify-center rounded-[7px] text-muted-foreground transition-colors duration-150 hover:bg-foreground/[0.04] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/35"
            aria-label="GitHub repository"
          >
            <GithubIcon className="size-3.5" />
          </a>
        </nav>
      </Container>

      <Container className="mt-10 flex flex-col items-start gap-1 border-t border-border/70 pt-6 text-[11px] text-muted-foreground sm:mt-12 sm:flex-row sm:justify-between sm:pt-7 sm:text-xs">
        <span>© {new Date().getFullYear()} LeakLock. MIT License.</span>
        <span className="font-mono">Built for developers who paste too fast.</span>
      </Container>
    </footer>
  );
}
