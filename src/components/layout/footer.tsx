import { GithubIcon } from "@/components/icons/github-icon";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/shared/container";
import { navLinks, siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-10">
      <Container className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <Logo />
          <p className="text-sm text-muted-foreground">
            {siteConfig.description}
          </p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-5 sm:justify-end">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="GitHub repository"
          >
            <GithubIcon className="size-4" />
          </a>
        </nav>
      </Container>

      <Container className="mt-8 flex flex-col items-center gap-1 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} LeakLock. MIT License.</span>
        <span>Built for developers who paste too fast.</span>
      </Container>
    </footer>
  );
}
