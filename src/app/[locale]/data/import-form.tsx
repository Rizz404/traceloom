"use client";

import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { Link } from "@/i18n/navigation";
import { type ImportResult, importProgress } from "./actions";

export function ImportForm() {
  const t = useTranslations("data");
  const [json, setJson] = useState("");
  const [result, setResult] = useState<ImportResult | { status: "failed" } | null>(null);
  const [busy, startTransition] = useTransition();

  const send = (text: string, confirmed: boolean) =>
    startTransition(async () => {
      try {
        setResult(await importProgress(text, confirmed));
      } catch {
        setResult({ status: "failed" });
      }
    });

  async function choose(file: File | undefined) {
    setResult(null);
    if (!file) return;
    const text = await file.text();
    setJson(text);
    send(text, false);
  }

  return (
    <>
      <label className="field">
        {t("file")}
        <input
          type="file"
          accept="application/json,.json"
          disabled={busy}
          onChange={(e) => void choose(e.target.files?.[0])}
        />
      </label>
      <div role="status">
        {busy && <p>{t("checking")}</p>}
        {!busy && result?.status === "preview" && <p>{t("preview", result.summary)}</p>}
        {!busy && result?.status === "done" && (
          <p>
            {t("done")} <Link href="/roadmap">{t("toRoadmap")}</Link>
          </p>
        )}
        {!busy && result?.status === "invalid" && <p>{t("invalid", { reason: result.reason })}</p>}
        {!busy && result?.status === "not-empty" && <p>{t("notEmpty")}</p>}
        {!busy && result?.status === "failed" && <p>{t("failed")}</p>}
      </div>
      {!busy && result?.status === "preview" && (
        <button type="button" className="primary" onClick={() => send(json, true)}>{t("confirm")}</button>
      )}
    </>
  );
}
