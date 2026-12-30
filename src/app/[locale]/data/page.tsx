import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { ImportForm } from "./import-form";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("data"))("title") };
}

export default async function DataPage() {
  const [t, locale, user] = await Promise.all([getTranslations("data"), getLocale(), currentUser()]);
  if (!user) return redirect({ href: "/roadmap", locale });
  return (
    <main>
      <div className="page-head">
        <h1>{t("title")}</h1>
      </div>
      <section className="panel question" aria-labelledby="export-title">
        <h2 id="export-title">{t("exportTitle")}</h2>
        <p className="prose">{t("exportText")}</p>
        <p>
          <a href="/api/export" download>{t("export")}</a>
        </p>
      </section>
      <section className="panel question" aria-labelledby="import-title">
        <h2 id="import-title">{t("importTitle")}</h2>
        <p className="prose">{t("importText")}</p>
        <ImportForm />
      </section>
    </main>
  );
}
