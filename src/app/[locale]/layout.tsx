import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Figtree, Gabarito, Red_Hat_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { themeScript } from "@/components/theme-script";
import { routing } from "@/i18n/routing";
import { currentUser } from "@/lib/auth";
import { currentLanguage } from "@/lib/language";
import "../globals.css";

const display = Gabarito({ subsets: ["latin"], variable: "--font-display" });
const text = Figtree({ subsets: ["latin"], variable: "--font-text" });
const code = Red_Hat_Mono({ subsets: ["latin"], variable: "--font-code" });

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: { default: "TraceLoom", template: "%s · TraceLoom" }, description: t("description") };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return (
    <html
      lang={locale}
      className={`${display.variable} ${text.variable} ${code.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <NextIntlClientProvider>
          <SiteHeader signedIn={Boolean(await currentUser())} language={await currentLanguage()} />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
