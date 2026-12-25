"use client";

import { useMemo } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "../translations/i18n";

export function I18nProvider({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: string;
}) {
  // One instance per locale: the server renders several locales in one process.
  const instance = useMemo(() => i18n.cloneInstance({ lng: locale }), [locale]);

  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}
