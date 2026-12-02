"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useLocale } from "next-intl";
import { ChevronDown } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  getInspirationIdFromSlug,
  getInspirationSlug,
  type SiteLocale,
} from "@/lib/inspiration-slugs";

const LANGUAGES = [
  { code: "fr", label: "Français" },
  { code: "en", label: "English" },
] as const;

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current =
    LANGUAGES.find((language) => language.code === locale) ??
    LANGUAGES.find((language) => language.code === routing.defaultLocale)!;

  useEffect(() => {
    if (!open) return;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const changeLanguage = (code: (typeof LANGUAGES)[number]["code"]) => {
    setOpen(false);
    if (code === locale) return;

    document.cookie = `suntrail-locale=${code}; path=/; max-age=31536000; samesite=lax`;
    const inspirationMatch = pathname.match(/^\/inspirations\/([^/]+)$/);
    const inspirationId = inspirationMatch
      ? getInspirationIdFromSlug(inspirationMatch[1])
      : undefined;
    const nextPath = inspirationId
      ? `/inspirations/${getInspirationSlug(inspirationId, code as SiteLocale)}`
      : window.location.pathname.replace(/^\/(?:fr|en)(?=\/|$)/, "") || "/";
    startTransition(() => {
      // A locale change is the same page in another language; keep the reader's position.
      router.replace(nextPath, { locale: code, scroll: false });
    });
  };

  return (
    <div className="right-information" ref={rootRef}>
      <ul className="rts-dropdown-menu switcher-language">
        <li className="has-child-menu">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={open}
            aria-label={`Language: ${current.label}`}
            disabled={isPending}
            onClick={() => setOpen((isOpen) => !isOpen)}
            className="language-switcher-trigger"
          >
            <span className="menu-item">{current.label}</span>
            <ChevronDown aria-hidden="true" size={14} />
          </button>
          {open && (
            <ul className="language-switcher-menu" role="menu">
              {LANGUAGES.map((language) => (
                <li key={language.code} role="none">
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={language.code === locale}
                    disabled={isPending || language.code === locale}
                    onClick={() => changeLanguage(language.code)}
                    className="language-switcher-option"
                  >
                    {language.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </li>
      </ul>
      <style jsx>{`
        .language-switcher-trigger,
        .language-switcher-option {
          border: 0;
          background: transparent;
          cursor: pointer;
          font: inherit;
        }

        .language-switcher-trigger {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 0;
          color: var(--st-switcher-color, #fff) !important;
          text-transform: uppercase;
        }

        .has-child-menu {
          position: relative;
        }

        .language-switcher-menu {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          z-index: 1000;
          display: flex;
          flex-direction: column;
          width: max-content;
          min-width: 136px;
          max-width: calc(100vw - 24px);
          margin: 0;
          padding: 6px;
          list-style: none;
          border-radius: 6px;
          background: #fff;
          box-shadow: 0 7px 18px rgb(24 16 16 / 12%);
        }

        .language-switcher-menu li {
          width: 100%;
          margin: 0;
        }

        .language-switcher-option {
          width: 100%;
          padding: 8px 12px;
          color: var(--color-heading-1);
          text-align: left;
        }

        .language-switcher-option:hover:not(:disabled),
        .language-switcher-option:focus-visible {
          color: var(--color-primary);
        }

        .language-switcher-option:disabled {
          cursor: default;
          opacity: 0.65;
        }
      `}</style>
    </div>
  );
}
