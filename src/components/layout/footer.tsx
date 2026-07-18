import { GithubIcon } from "@/components/icons/github-icon";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/shared/container";
import { navLinks, siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="band-ink band-ink-quiet border-t border-ink-line py-12 sm:py-14">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between sm:gap-12">
        <div className="max-w-[17rem]">
          <Logo ink />
          <p className="mt-3.5 text-[13px] leading-[1.6] text-ink-paper-soft">
            {siteConfig.description}
          </p>
        </div>

        <nav className="font-mono flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8125rem] tracking-[0.04em] uppercase" aria-label="Footer">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href.startsWith("#") ? `/${link.href}` : link.href}
              className="text-ink-paper-soft transition-colors duration-150 hover:text-ink-paper"
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex size-8 items-center justify-center rounded-sm text-ink-paper-soft transition-colors duration-150 hover:text-ink-paper"
            aria-label="GitHub repository"
          >
            <GithubIcon className="size-3.5" />
          </a>
        </nav>
      </Container>

      <Container className="mt-10 flex flex-col items-start gap-1 border-t border-ink-line pt-6 text-[11px] text-ink-paper-soft sm:mt-12 sm:flex-row sm:justify-between sm:pt-7 sm:text-xs">
        <span>© {new Date().getFullYear()} LeakLock. MIT License.</span>
        <span className="font-mono">Built for developers who paste too fast.</span>
      </Container>
    </footer>
  );
}
