"use client";

import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { useLocale } from "next-intl";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { headerHtml } from "@/lib/homepage-html";
import { translateHomepageMarkup } from "@/lib/homepage-translations";

const switcherMarker = "<!-- LANGUAGE_SWITCHER -->";

export default function Header() {
  const locale = useLocale();
  const [switcherHost, setSwitcherHost] = useState<HTMLElement | null>(null);
  const headerWithPlaceholder = translateHomepageMarkup(
    headerHtml,
    locale,
  ).replace(
    switcherMarker,
    '<div class="header-utility" data-language-switcher-root></div>',
  );
  const setHeaderElement = useCallback((element: HTMLDivElement | null) => {
    setSwitcherHost(
      element?.querySelector<HTMLElement>("[data-language-switcher-root]") ??
        null,
    );
  }, []);

  return (
    <>
      <div
        ref={setHeaderElement}
        dangerouslySetInnerHTML={{ __html: headerWithPlaceholder }}
      />
      {switcherHost && createPortal(<LanguageSwitcher />, switcherHost)}
    </>
  );
}
