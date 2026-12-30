import { useTranslations } from "next-intl";
import { type MistakeLabel, mistakeLabels } from "@/grading/labels";
import { changeLabels } from "./actions";

export function Labels({ roundId, position, labels }: { roundId: string; position: number; labels: MistakeLabel[] }) {
  const t = useTranslations("result");
  const mistake = useTranslations("mistake");
  return (
    <details className="companion">
      <summary>{t("editLabels")}</summary>
      <form action={changeLabels.bind(null, roundId, position)}>
        <fieldset className="checks" key={labels.join()}>
          <legend>{t("labelsLegend")}</legend>
          {mistakeLabels.map((label) => (
            <label key={label}>
              <input type="checkbox" name="label" value={label} defaultChecked={labels.includes(label)} /> {mistake(label)}
            </label>
          ))}
        </fieldset>
        <button type="submit">{t("saveLabels")}</button>
      </form>
    </details>
  );
}
