"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { localePath } from "@/lib/locale";

// Internal link that stays in the visitor's language.
export default function LocalLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const { lang } = useLanguage();
  return <Link href={localePath(href, lang)} {...props} />;
}
