import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { phases } from "@/content/roadmap";
import { currentUser } from "@/lib/auth";
import { parseFilter, taskTypes } from "@/rounds/random";
import { signIn, startRandom } from "../actions";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations("random"))("title") };
}

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function RandomPage({ searchParams }: Props) {
  const [query, t, types, roadmap, locale, user] = await Promise.all([
    searchParams,
    getTranslations("random"),
    getTranslations("taskType"),
    getTranslations("roadmap"),
    getLocale(),
    currentUser(),
  ]);
  const filter = parseFilter((name) => query[name]);

  return (
    <main>
      <div className="page-head band">
        <h1>{t("title")}</h1>
        <p>{t("intro")}</p>
      </div>
      {!user ? (
        <form className="actions" action={signIn}>
          <button type="submit" className="primary">{roadmap("signIn")}</button>
        </form>
      ) : (
        <form action={startRandom}>
          {query.few !== undefined && <p className="notice" role="alert">{t("few")}</p>}
          <fieldset className="choices">
            <legend>{t("scope")}</legend>
            {(["progress", "free"] as const).map((scope) => (
              <label key={scope}>
                <input type="radio" name="scope" value={scope} defaultChecked={filter.scope === scope} />
                {t(scope)}
              </label>
            ))}
          </fieldset>
          <p className="quiet">{t("freeNote")}</p>
          <div className="fields">
            <label className="field">
              {t("phase")}
              <select name="phase" defaultValue={filter.phase ?? ""}>
                <option value="">{t("all")}</option>
                {phases.map((p) => (
                  <option key={p.number} value={p.number}>
                    {roadmap("phase", { number: p.number, title: p.title[locale] })}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              {t("topic")}
              <select name="topic" defaultValue={filter.topic ?? ""}>
                <option value="">{t("all")}</option>
                {phases.flatMap((p) => p.topics).filter((x) => x.levels.length).map((x) => (
                  <option key={x.id} value={x.id}>{x.title[locale]}</option>
                ))}
              </select>
            </label>
            <label className="field">
              {t("step")}
              <select name="step" defaultValue={filter.step ?? ""}>
                <option value="">{t("all")}</option>
                {([1, 2, 3] as const).map((step) => (
                  <option key={step} value={step}>{t(`steps.${step}`)}</option>
                ))}
              </select>
            </label>
            <label className="field">
              {t("type")}
              <select name="type" defaultValue={filter.type ?? ""}>
                <option value="">{t("all")}</option>
                {taskTypes.map((type) => (
                  <option key={type} value={type}>{types(type)}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="actions">
            <button type="submit" className="primary">{t("start")}</button>
          </div>
        </form>
      )}
    </main>
  );
}
