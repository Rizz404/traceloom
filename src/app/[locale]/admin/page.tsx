import type { Metadata } from "next";
import { getFormatter, getTranslations } from "next-intl/server";
import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { currentUser } from "@/lib/auth";
import { closeReport, isAdmin, reportsOf } from "@/rounds/report";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

async function requireAdmin() {
  const user = await currentUser();
  // Everyone else sees the same page as for an address that does not exist.
  if (!user || !(await isAdmin(db, user.id))) notFound();
}

async function toggle(id: number, closed: boolean) {
  "use server";
  await requireAdmin();
  await closeReport(db, id, closed);
  revalidatePath("/[locale]/admin", "page");
}

export default async function AdminPage() {
  await requireAdmin();
  const [t, reasons, format, reports] = await Promise.all([
    getTranslations("admin"),
    getTranslations("report.reasons"),
    getFormatter(),
    reportsOf(db),
  ]);
  return (
    <main>
      <div className="page-head">
        <h1>{t("title")}</h1>
        <p>{reports.length ? t("intro") : t("empty")}</p>
      </div>
      {reports.map((r) => (
        <section className="panel question" key={r.id}>
          <h2><code>{r.questionId}</code></h2>
          <p>
            {reasons(r.reason)}, {t("version", { version: r.version })}, {format.dateTime(r.createdAt, { dateStyle: "medium" })}
          </p>
          {r.message && <pre className="note">{r.message}</pre>}
          <form className="actions" action={toggle.bind(null, r.id, !r.closed)}>
            <button type="submit">{r.closed ? t("reopen") : t("close")}</button>
          </form>
        </section>
      ))}
    </main>
  );
}
