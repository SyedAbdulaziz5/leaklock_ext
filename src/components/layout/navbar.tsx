"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { GithubIcon } from "@/components/icons/github-icon";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { installHref, installLabel, navLinks, siteConfig } from "@/lib/site-config";

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-paper-line bg-[rgba(233,235,227,0.85)] backdrop-blur-md">
      <Container className="flex h-14 items-center justify-between">
        <Link
          href="/"
          className="flex items-center rounded-sm"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href.startsWith("#") ? `/${link.href}` : link.href}
              className="font-mono rounded-sm px-3 py-1.5 text-[0.8125rem] font-medium tracking-[0.04em] text-paper-ink-soft uppercase transition-colors duration-150 hover:text-paper-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            variant="secondary-paper"
            size="sm"
            render={
              <a href={siteConfig.github} target="_blank" rel="noreferrer">
                <GithubIcon className="size-3.5" />
                Source
              </a>
            }
          />
          <Button
            variant="primary"
            size="sm"
            render={
              <a href={installHref} target="_blank" rel="noreferrer">
                {installLabel}
              </a>
            }
          />
        </div>

        <button
          type="button"
          className="inline-flex size-9 items-center justify-center rounded-sm text-paper-ink transition-colors hover:bg-paper-ink/[0.05] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X className="size-[18px]" strokeWidth={2} /> : <Menu className="size-[18px]" strokeWidth={2} />}
        </button>
      </Container>

      {open ? (
        <div
          id="mobile-nav"
          className="border-b border-paper-line bg-paper-bg md:hidden"
        >
          <Container className="flex flex-col gap-0.5 py-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href.startsWith("#") ? `/${link.href}` : link.href}
                onClick={() => setOpen(false)}
                className="font-mono rounded-sm px-3 py-2.5 text-[0.8125rem] font-medium tracking-[0.04em] text-paper-ink-soft uppercase transition-colors hover:text-paper-ink"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2">
              <Button
                variant="secondary-paper"
                size="sm"
                className="flex-1"
                render={
                  <a href={siteConfig.github} target="_blank" rel="noreferrer">
                    <GithubIcon className="size-3.5" />
                    Source
                  </a>
                }
              />
              <Button
                variant="primary"
                size="sm"
                className="flex-1"
                render={
                  <a href={installHref} target="_blank" rel="noreferrer">
                    {installLabel}
                  </a>
                }
              />
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
