import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { signOut } from "../actions";
import { deleteAccount, resetAccount } from "./actions";
import { ImportForm } from "./import-form";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("data"))("title") };
}

export default async function DataPage({ searchParams }: { searchParams: Promise<{ reset?: string }> }) {
  const [{ reset }, t, account, locale, user] = await Promise.all([
    searchParams,
    getTranslations("data"),
    getTranslations("roadmap"),
    getLocale(),
    currentUser(),
  ]);
  if (!user) return redirect({ href: "/roadmap", locale });
  return (
    <main>
      <div className="page-head band">
        <h1>{t("title")}</h1>
      </div>
      {reset && <p className="panel" role="status">{t("resetDone")}</p>}
      <form className="actions" action={signOut}>
        <p>{account("signedIn", { name: user.name })}</p>
        <button type="submit">{account("signOut")}</button>
      </form>
      <section className="question" aria-labelledby="export-title">
        <h2 id="export-title">{t("exportTitle")}</h2>
        <p className="prose">{t("exportText")}</p>
        <p>
          <a href="/api/export" download>{t("export")}</a>
        </p>
        <p className="prose">{t("markdownText")}</p>
        <p>
          <a href={`/api/export/markdown?locale=${locale}`} download>{t("markdown")}</a>
        </p>
      </section>
      <section className="question" aria-labelledby="import-title">
        <h2 id="import-title">{t("importTitle")}</h2>
        <p className="prose">{t("importText")}</p>
        <ImportForm key={reset} />
      </section>
      <section className="question" aria-labelledby="reset-title">
        <h2 id="reset-title">{t("resetTitle")}</h2>
        <p className="prose">{t("resetText")}</p>
        <form action={resetAccount}>
          <p>
            <label>
              <input type="checkbox" name="sure" value="yes" required /> {t("resetSure")}
            </label>
          </p>
          <div className="actions">
            <button type="submit">{t("reset")}</button>
          </div>
        </form>
      </section>
      <section className="question" aria-labelledby="delete-title">
        <h2 id="delete-title">{t("deleteTitle")}</h2>
        <p className="prose">{t("deleteText")}</p>
        <form action={deleteAccount}>
          <p>
            <label>
              <input type="checkbox" name="sure" value="yes" required /> {t("deleteSure")}
            </label>
          </p>
          <div className="actions">
            <button type="submit">{t("delete")}</button>
          </div>
        </form>
      </section>
    </main>
  );
}
