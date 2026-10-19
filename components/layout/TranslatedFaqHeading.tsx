"use client";

import { useTranslations } from "next-intl";

export default function TranslatedFaqHeading({
  className,
}: {
  className?: string;
}) {
  const t = useTranslations("Homepage");
  return <h2 className={className}>{t("faq")}</h2>;
}
