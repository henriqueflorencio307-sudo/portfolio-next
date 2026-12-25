"use client";

import { I18nProvider } from "./i18n.provider";
import { TanStackProvider } from "./tanstack.provider";

export function Providers({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: string;
}) {
  return (
    <TanStackProvider>
      <I18nProvider locale={locale}>{children}</I18nProvider>
    </TanStackProvider>
  );
}
