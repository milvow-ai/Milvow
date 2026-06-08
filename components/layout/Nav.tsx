"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "./Container";
import { cn } from "@/lib/cn";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          scrolled || menuOpen
            ? "border-b border-line bg-black/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <Container as="div" className="flex h-16 items-center justify-between lg:h-20">
          <Link
            href="/"
            className="text-display text-xl font-semibold tracking-tight text-text lg:text-2xl"
            aria-label="Milvow home"
            onClick={closeMenu}
          >
            {/* TODO: replace with final logo file */}
            {site.name}
          </Link>

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Main navigation"
          >
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted transition-colors duration-300 hover:text-text"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 lg:gap-4">
            <a
              href={site.demoNumberHref}
              className="hidden text-sm text-muted-2 transition-colors duration-300 hover:text-text md:inline"
            >
              {site.demoNumber}
            </a>
            <Button href="/book" size="sm" className="hidden sm:inline-flex">
              Book a Demo
            </Button>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-text transition-colors hover:border-muted-2 hover:text-text lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </Container>
      </header>

      <div
        id="mobile-nav"
        className={cn(
          "fixed inset-0 z-40 bg-black/95 backdrop-blur-lg transition-opacity duration-500 lg:hidden",
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
        aria-hidden={!menuOpen}
      >
        <Container className="flex h-full flex-col pt-24 pb-8">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl px-4 py-4 text-2xl font-medium text-text transition-colors hover:bg-bg-elev"
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto flex flex-col gap-4 border-t border-line pt-8">
            <a
              href={site.demoNumberHref}
              className="text-base text-muted transition-colors hover:text-text"
              onClick={closeMenu}
            >
              {site.demoNumber}
            </a>
            <Button href="/book" onClick={closeMenu}>
              Book a Demo
            </Button>
          </div>
        </Container>
      </div>
    </>
  );
}
