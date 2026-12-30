"use client";

import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { sendReport } from "./actions";

const reasons = ["key", "wording", "translation", "other"] as const;

export function Report({ roundId, position }: { roundId: string; position: number }) {
  const t = useTranslations("report");
  const [state, setState] = useState<"open" | "sent" | "failed">("open");
  const [busy, startTransition] = useTransition();

  const send = (form: FormData) =>
    startTransition(async () => {
      try {
        await sendReport(roundId, position, form);
        setState("sent");
      } catch {
        setState("failed");
      }
    });

  return (
    <details className="companion">
      <summary>{t("title")}</summary>
      {state === "sent" ? (
        <p role="status">{t("sent")}</p>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); send(new FormData(e.currentTarget)); }}>
          <div className="note-steps">
            <label className="field">
              {t("reason")}
              <select name="reason">
                {reasons.map((reason) => (
                  <option key={reason} value={reason}>{t(`reasons.${reason}`)}</option>
                ))}
              </select>
            </label>
            <label className="field">
              {t("message")}
              <textarea name="message" rows={3} maxLength={2000} />
            </label>
          </div>
          <button type="submit" disabled={busy}>{t("send")}</button>
          <p role="alert">{state === "failed" && t("failed")}</p>
        </form>
      )}
    </details>
  );
}
