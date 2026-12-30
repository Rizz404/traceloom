import type { Metadata } from "next";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { questions } from "@/content";
import { phases } from "@/content/roadmap";
import { db } from "@/db";
import { redirect } from "@/i18n/navigation";
import { currentUser } from "@/lib/auth";
import { backlogOf, reviewOf, suggestTopics, topicOf } from "@/rounds/backlog";
import { historyOf } from "@/rounds/progress";
import { changeBacklog, practiceTopic } from "../actions";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("backlog"))("title") };
}

const topics = phases.flatMap((p) => p.topics);
const priorities = ["high", "medium", "low"] as const;

export default async function BacklogPage() {
  const [t, mistake, format, locale, user] = await Promise.all([
    getTranslations("backlog"),
    getTranslations("mistake"),
    getFormatter(),
    getLocale(),
    currentUser(),
  ]);
  if (!user) return redirect({ href: "/roadmap", locale });
  const [items, history] = await Promise.all([backlogOf(db, user.id), historyOf(db, user.id)]);
  const suggestions = suggestTopics(history, items);
  const now = new Date();
  const rows = items
    .map((item) => ({ ...item, ...reviewOf(item, history) }))
    .sort((a, b) => priorities.indexOf(a.priority) - priorities.indexOf(b.priority) || a.due.getTime() - b.due.getTime());
  const name = (id: string) => topics.find((topic) => topic.id === id)?.title[locale] ?? id;
  const canPractice = (id: string) => questions.filter((q) => topicOf(q.level) === id).length >= 3;
  const open = topics.filter((topic) => topic.levels.length && !items.some((i) => i.topic === topic.id));

  return (
    <main>
      <div className="page-head">
        <h1>{t("title")}</h1>
        <p>{t("intro")}</p>
      </div>

      {suggestions.length > 0 && (
        <section className="panel question" aria-labelledby="suggestions-title">
          <h2 id="suggestions-title">{t("suggestions")}</h2>
          {suggestions.map(({ topic, label }) => (
            <form className="actions" key={`${topic} ${label}`} action={changeBacklog.bind(null, topic)}>
              <p>{t("suggest", { topic: name(topic), label: mistake(label) })}</p>
              <button type="submit" name="priority" value="medium">{t("add")}</button>
            </form>
          ))}
        </section>
      )}

      {rows.length === 0 && <p>{t("empty")}</p>}
      {rows.map(({ topic, priority, due, ready }) => (
        <section className="panel question" key={topic} aria-labelledby={`topic-${topic}`}>
          <h2 id={`topic-${topic}`}>{name(topic)}</h2>
          <p>{due <= now ? t("dueNow") : t("due", { date: format.dateTime(due, { dateStyle: "medium" }) })}</p>
          {ready && <p>{t("ready")}</p>}
          <div className="actions">
            {canPractice(topic) && (
              <form action={practiceTopic.bind(null, topic)}>
                <button type="submit" className="primary">{t("practice")}</button>
              </form>
            )}
            <form className="actions" action={changeBacklog.bind(null, topic)}>
              <label>
                {t("priority")}{" "}
                <select key={priority} name="priority" defaultValue={priority}>
                  {priorities.map((p) => (
                    <option key={p} value={p}>{t(p)}</option>
                  ))}
                </select>
              </label>
              <button type="submit">{t("save")}</button>
            </form>
            <form action={changeBacklog.bind(null, topic)}>
              <button type="submit" name="priority" value="remove">{t("remove")}</button>
            </form>
          </div>
        </section>
      ))}

      {open.length > 0 && (
        <section className="panel question" aria-labelledby="add-title">
          <h2 id="add-title">{t("addTitle")}</h2>
          <form className="actions" action={changeBacklog.bind(null, null)}>
            <label>
              {t("topic")}{" "}
              <select name="topic">
                {open.map((topic) => (
                  <option key={topic.id} value={topic.id}>{topic.title[locale]}</option>
                ))}
              </select>
            </label>
            <button type="submit" name="priority" value="medium">{t("add")}</button>
          </form>
        </section>
      )}
    </main>
  );
}
