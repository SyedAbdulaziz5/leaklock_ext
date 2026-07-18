"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { GithubIcon } from "@/components/icons/github-icon";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { easeOutFast } from "@/lib/motion";
import { navLinks, siteConfig } from "@/lib/site-config";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={[
        "sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200",
        scrolled
          ? "border-b border-border/60 bg-[color-mix(in_srgb,var(--paper)_68%,transparent)] backdrop-blur-xl supports-[backdrop-filter]:bg-[color-mix(in_srgb,var(--paper)_52%,transparent)]"
          : "border-b border-transparent bg-[color-mix(in_srgb,var(--paper)_82%,transparent)] backdrop-blur-md supports-[backdrop-filter]:bg-[color-mix(in_srgb,var(--paper)_62%,transparent)]",
      ].join(" ")}
    >
      <Container className="flex h-[3.25rem] items-center justify-between sm:h-14">
        <Link
          href="/"
          className="flex items-center rounded-[7px] focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-[7px] px-2.5 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors duration-150 hover:bg-foreground/[0.04] hover:text-foreground focus-visible:bg-foreground/[0.04] focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring/35"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-1.5 md:flex">
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground"
            render={
              <a href={siteConfig.github} target="_blank" rel="noreferrer">
                <GithubIcon className="size-3.5" />
                Source
              </a>
            }
          />
          <Button
            size="sm"
            className="btn-elevated bg-ink text-ink-foreground hover:bg-ink/90"
            render={
              <a href={siteConfig.chromeStore} target="_blank" rel="noreferrer">
                Add to Chrome
              </a>
            }
          />
        </div>

        <button
          type="button"
          className="inline-flex size-9 items-center justify-center rounded-[9px] text-foreground transition-colors hover:bg-foreground/[0.05] focus-visible:ring-2 focus-visible:ring-ring/40 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X className="size-[18px]" strokeWidth={2} /> : <Menu className="size-[18px]" strokeWidth={2} />}
        </button>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={easeOutFast}
            className="overflow-hidden border-b border-border/60 bg-paper/98 backdrop-blur-xl md:hidden"
          >
            <Container className="flex flex-col gap-0.5 py-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-[9px] px-3 py-2.5 text-[14px] font-medium text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex items-center gap-2">
                <Button
                  variant="outline"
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
                  size="sm"
                  className="btn-elevated flex-1 bg-ink text-ink-foreground hover:bg-ink/90"
                  render={
                    <a href={siteConfig.chromeStore} target="_blank" rel="noreferrer">
                      Add to Chrome
                    </a>
                  }
                />
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
