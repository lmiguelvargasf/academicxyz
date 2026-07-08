"use client";

import { useState } from "react";
import Link from "next/link";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import type { Locale } from "@/lib/i18n";

type NavItem = {
  href: string;
  label: string;
};

type MobileNavProps = {
  locale: Locale;
  items: NavItem[];
  menuLabel: string;
  closeLabel: string;
};

export function MobileNav({
  locale,
  items,
  menuLabel,
  closeLabel,
}: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-mist bg-paper px-3 text-sm font-medium text-ink"
      >
        {open ? closeLabel : menuLabel}
      </button>

      {open && (
        <div
          id="mobile-nav-panel"
          className="absolute inset-x-0 top-full border-b border-mist bg-paper/95 backdrop-blur-md"
        >
          <nav
            aria-label={menuLabel}
            className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4"
          >
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base text-slate transition-colors hover:bg-mist/60 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 border-t border-mist pt-4">
              <LanguageSwitch locale={locale} />
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
