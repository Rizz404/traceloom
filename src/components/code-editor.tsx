"use client";

import { autocompletion } from "@codemirror/autocomplete";
import { go } from "@codemirror/lang-go";
import { java } from "@codemirror/lang-java";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { HighlightStyle, indentUnit, type LanguageSupport, syntaxHighlighting } from "@codemirror/language";
import { Compartment, EditorState } from "@codemirror/state";
import { tags } from "@lezer/highlight";
import { basicSetup, EditorView } from "codemirror";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { Language } from "@/engine/language";
import { suggest } from "./suggestions";

interface Props {
  /** Read once, when the editor opens. TypeScript when absent. */
  language?: Language;
  value: string;
  onChange: (value: string) => void;
  /** Id of the visible label. */
  labelledBy: string;
  readOnly?: boolean;
}

const MAX_LENGTH = 20_000;

const support: Record<Language, () => LanguageSupport> = {
  typescript: () => javascript({ typescript: true }),
  python,
  java,
  go,
};

// Colors come from the page, so both themes follow. The Tab key keeps moving the focus on purpose.
const look = EditorView.theme({
  "&": { background: "var(--panel)", color: "var(--ink)", border: "2px solid var(--control)", borderRadius: "var(--radius)" },
  "&.cm-focused": { outline: "3px solid var(--focus)", outlineOffset: "2px" },
  ".cm-scroller": { fontFamily: "var(--font-code), monospace", fontVariantLigatures: "none", lineHeight: "1.6", minHeight: "16rem" },
  ".cm-content": { caretColor: "var(--ink)" },
  ".cm-cursor": { borderLeftColor: "var(--ink)" },
  ".cm-gutters": { background: "var(--panel)", color: "var(--muted)", borderRight: "1px solid var(--line)" },
  ".cm-activeLine, .cm-activeLineGutter": { background: "color-mix(in srgb, var(--line) 30%, transparent)" },
  "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground": {
    background: "color-mix(in srgb, var(--accent) 30%, transparent)",
  },
  ".cm-matchingBracket": { background: "transparent", color: "inherit", outline: "1px solid var(--accent)" },
  ".cm-tooltip, .cm-panels": { background: "var(--panel)", color: "var(--ink)", border: "1px solid var(--line)" },
  ".cm-tooltip-autocomplete ul li[aria-selected]": { background: "var(--accent)", color: "var(--on-accent)" },
});

const colors = HighlightStyle.define([
  { tag: [tags.keyword, tags.operatorKeyword, tags.controlKeyword], color: "var(--plum)", fontWeight: "600" },
  { tag: [tags.string, tags.number, tags.bool, tags.null], color: "var(--literal)" },
  { tag: [tags.comment, tags.typeName], color: "var(--muted)" },
]);

/** Without sources, neither typing nor Ctrl+Space opens the list. */
const suggesting = (on: boolean) => (on ? [] : autocompletion({ override: [] }));

function suggestionsOn(): boolean {
  try {
    return localStorage.suggestions !== "off";
  } catch {
    return true;
  }
}

export default function CodeEditor({ language = "typescript", value, onChange, labelledBy, readOnly = false }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView>(undefined);
  const locked = useRef(new Compartment());
  const helper = useRef(new Compartment());
  const t = useTranslations("editor");
  // This component never renders on the server, so storage can be read right away.
  const [suggestions, setSuggestions] = useState(suggestionsOn);
  const latest = useRef(onChange);

  useEffect(() => {
    latest.current = onChange;
  });

  // The editor is made once; later values arrive through the effects below.
  useEffect(() => {
    const sources = suggest(language).map((autocomplete) => ({ autocomplete }));
    const editor = new EditorView({
      parent: host.current!,
      doc: value,
      extensions: [
        basicSetup,
        support[language](),
        indentUnit.of(language === "typescript" ? "  " : language === "go" ? "\t" : "    "),
        EditorState.languageData.of(() => sources),
        helper.current.of(suggesting(suggestions)),
        syntaxHighlighting(colors),
        look,
        EditorView.contentAttributes.of({ "aria-labelledby": labelledBy }),
        EditorState.changeFilter.of((change) => change.newDoc.length <= MAX_LENGTH),
        locked.current.of(EditorState.readOnly.of(readOnly)),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) latest.current(update.state.doc.toString());
        }),
      ],
    });
    view.current = editor;
    return () => editor.destroy();
  }, []);

  useEffect(() => {
    const editor = view.current!;
    const current = editor.state.doc.toString();
    if (current !== value) editor.dispatch({ changes: { from: 0, to: current.length, insert: value } });
  }, [value]);

  useEffect(() => {
    view.current!.dispatch({ effects: locked.current.reconfigure(EditorState.readOnly.of(readOnly)) });
  }, [readOnly]);

  function change(on: boolean) {
    setSuggestions(on);
    view.current!.dispatch({ effects: helper.current.reconfigure(suggesting(on)) });
    try {
      localStorage.suggestions = on ? "on" : "off";
    } catch {
      // Storage can be blocked; the choice then lasts for this editor only.
    }
  }

  return (
    <>
      <div ref={host} className="editor" />
      <label className="suggestions">
        <input type="checkbox" checked={suggestions} onChange={(e) => change(e.target.checked)} /> {t("suggestions")}
      </label>
    </>
  );
}
