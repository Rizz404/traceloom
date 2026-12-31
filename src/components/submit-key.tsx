import { useEffect } from "react";

type Key = Pick<KeyboardEvent, "key" | "ctrlKey" | "metaKey" | "shiftKey" | "altKey" | "repeat" | "isComposing">;

/** Ctrl+Enter, or Cmd+Enter on a Mac. Holding it down counts once, so it never skips the warning about empty answers. */
export const isSubmitKey = (e: Key): boolean =>
  e.key === "Enter" && (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && !e.repeat && !e.isComposing;

/** Does the same as the main button from anywhere on the page. No action while that button is disabled. */
export function useSubmitKey(action: (() => void) | undefined) {
  useEffect(() => {
    const press = (e: KeyboardEvent) => {
      // On a link these keys open a new tab.
      if (!action || !isSubmitKey(e) || (e.target instanceof Element && e.target.closest("a"))) return;
      e.preventDefault();
      e.stopPropagation();
      // Interview notes are saved when their field is left, as a click on the button would do.
      const field = document.activeElement;
      if (field instanceof HTMLTextAreaElement) {
        field.blur();
        field.focus();
      }
      action();
    };
    // Before the code editor, where these keys would add an empty line.
    window.addEventListener("keydown", press, true);
    return () => window.removeEventListener("keydown", press, true);
  });
}

/** For the main button, next to which the hint is shown. */
export const submitKeys = { "aria-keyshortcuts": "Control+Enter Meta+Enter" };

export const SubmitHint = () => <kbd className="shortcut" aria-hidden="true">Ctrl+Enter</kbd>;
