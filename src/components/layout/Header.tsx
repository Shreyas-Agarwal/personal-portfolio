"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { getSheetMeta, NAV, REVISION } from "@/lib/sheet";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const meta = getSheetMeta(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  // Close the phone menu on navigation, and lock page scroll while it is open.
  // biome-ignore lint/correctness/useExhaustiveDependencies: close on every route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink bg-paper print:hidden">
        <div className="flex min-h-[3.75rem] items-stretch sm:min-h-[4.2rem] lg:min-h-[4.4rem]">
          <Link
            href="/"
            className="flex flex-1 flex-col justify-center gap-[0.05rem] px-5 py-2 sm:flex-none sm:gap-[0.1rem] sm:px-6 sm:py-[0.6rem] lg:px-12"
          >
            <span className="font-serif text-[1.25rem] font-medium leading-[1.1] sm:text-[1.3rem] lg:text-[1.45rem]">
              Shreyas Agarwal
            </span>
            <span className="label text-[0.64rem] sm:text-[0.72rem]">
              Data &amp; systems engineer
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden flex-1 items-center gap-6 border-l border-ink px-[1.4rem] sm:flex lg:gap-[2.4rem] lg:px-8"
          >
            {NAV.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={meta.nav === item.key ? "page" : undefined}
                className={cn(
                  "py-[0.35rem] font-medium hover:text-alert",
                  meta.nav === item.key && "shadow-[inset_0_-2px_0_var(--color-ink)]",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col justify-center border-l border-ink px-[0.9rem] sm:px-4 lg:px-[1.4rem]">
            <span className="label text-[0.64rem] sm:text-[0.72rem]">Sheet</span>
            <span className="whitespace-nowrap text-[0.85rem] font-medium sm:text-[0.95rem]">
              <span className="sm:hidden">{meta.code}</span>
              <span className="hidden sm:inline">{meta.sheet}</span>
            </span>
          </div>
          <div className="hidden flex-col justify-center whitespace-nowrap border-l border-ink px-[1.4rem] lg:flex">
            <span className="label">Revision</span>
            <span className="text-[0.95rem] font-medium">{REVISION}</span>
          </div>

          <a
            href="#contact"
            className="hidden min-h-11 items-center gap-[0.6rem] whitespace-nowrap border-l border-ink bg-ink px-6 text-[0.95rem] font-semibold text-paper hover:text-signal sm:inline-flex lg:px-[2.4rem]"
          >
            Get in touch →
          </a>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen(true)}
            className="flex w-[3.75rem] items-center justify-center border-l border-ink bg-ink text-paper sm:hidden"
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>

        {/* Ruler with a scroll-progress fill */}
        <div
          aria-hidden="true"
          className="relative h-2 bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_1px,transparent_1px_10%)] bg-[length:100%_50%] bg-top bg-no-repeat"
        >
          <div className="page-progress" />
        </div>
      </header>

      {/* Phone menu */}
      <div
        id={menuId}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!menuOpen}
        className="fixed inset-0 z-50 flex-col gap-[0.2rem] bg-ink p-6 text-paper data-[open=true]:flex sm:hidden"
        data-open={menuOpen}
      >
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          className="mb-4 inline-flex min-h-11 items-center gap-2 self-end border border-paper px-4 font-mono text-[0.8rem] font-medium uppercase tracking-[0.08em]"
        >
          <X size={14} aria-hidden="true" />
          Close
        </button>
        {[{ key: "home", href: "/", label: "Home" }, ...NAV].map((item) => (
          <Link
            key={item.key}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            className="border-b border-[#3a3a3a] py-[0.7rem] font-serif text-[2.2rem] text-paper"
          >
            {item.label}
          </Link>
        ))}
        <a
          href="#contact"
          className="mt-6 inline-flex min-h-12 items-center justify-center bg-paper px-5 font-semibold text-ink"
        >
          Get in touch →
        </a>
      </div>
    </>
  );
}
