"use client";

import { useTranslations } from "next-intl";
import { type RefObject, useEffect, useState } from "react";
import { singleKeysOn, useSingleKey } from "./shortcuts";

const list = [
  ["submit", "Ctrl+Enter"],
  ["back", "Ctrl+Shift+Enter"],
  ["pick", "1-9"],
  ["step", "\u2190 \u2192"],
  ["level", "N"],
  ["help", "?"],
] as const;

/** Every shortcut in one dialog, opened with "?" or from the settings menu. */
export function ShortcutHelp({ dialog }: { dialog: RefObject<HTMLDialogElement | null> }) {
  const t = useTranslations("shortcuts");
  const [single, setSingle] = useState(true);
  useEffect(() => setSingle(singleKeysOn()), []);
  useSingleKey("?", () => dialog.current?.showModal());

  function change(on: boolean) {
    setSingle(on);
    try {
      localStorage.singleKeys = on ? "on" : "off";
    } catch {
      // Storage can be blocked; single keys then stay on.
    }
  }

  return (
    <dialog className="help" ref={dialog} aria-labelledby="help-title">
      <h2 id="help-title">{t("title")}</h2>
      <dl>
        {list.map(([name, keys]) => (
          <div key={name}>
            <dt>{t(name)}</dt>
            <dd><kbd>{keys}</kbd></dd>
          </div>
        ))}
      </dl>
      <p className="quiet">{t("mac")}</p>
      <label>
        <input type="checkbox" checked={single} onChange={(e) => change(e.target.checked)} /> {t("single")}
      </label>
      <form method="dialog">
        <button type="submit">{t("close")}</button>
      </form>
    </dialog>
  );
}
