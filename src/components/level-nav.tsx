import { useLocale, useTranslations } from "next-intl";
import { levels } from "@/content/roadmap";
import { Link } from "@/i18n/navigation";

/** The level after this one in the roadmap, if any. */
export const levelAfter = (id: string) => levels[levels.findIndex((l) => l.id === id) + 1];

/** Links to the levels before and after this one, so the roadmap is not needed in between. */
export function LevelNav({ id }: { id: string }) {
  const t = useTranslations("level");
  const locale = useLocale();
  const before = levels[levels.findIndex((l) => l.id === id) - 1];
  const after = levelAfter(id);
  return (
    <nav className="level-nav" aria-label={t("others")}>
      {before && (
        <Link href={`/level/${before.id}`}><small>{t("before")}</small>{before.title[locale]}</Link>
      )}
      {after && (
        <Link className="after" href={`/level/${after.id}`}><small>{t("after")}</small>{after.title[locale]}</Link>
      )}
    </nav>
  );
}
