import { useEffect } from "react";

type Key = Pick<KeyboardEvent, "key" | "ctrlKey" | "metaKey" | "shiftKey" | "altKey" | "repeat" | "isComposing">;

const isEnter = (e: Key) => e.key === "Enter" && (e.ctrlKey || e.metaKey) && !e.altKey && !e.repeat && !e.isComposing;

/** Ctrl+Enter, or Cmd+Enter on a Mac. Holding it down counts once, so it never skips the warning about empty answers. */
export const isSubmitKey = (e: Key): boolean => isEnter(e) && !e.shiftKey;
export const isBackKey = (e: Key): boolean => isEnter(e) && e.shiftKey;

/** A key without Ctrl, Alt or Cmd. Shift is allowed, because some keyboards need it for "?" and digits. */
export const isPlainKey = (e: Key): boolean => !e.ctrlKey && !e.metaKey && !e.altKey && !e.isComposing;

const onLink = (e: KeyboardEvent) => e.target instanceof Element && e.target.closest("a") !== null;

/** Whether the key belongs to the field it is pressed in. */
const inField = ({ target }: KeyboardEvent) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || target.matches("textarea, select, input:not([type=radio], [type=checkbox])"));

/** Runs `action` for a key pressed anywhere on the page, except behind an open dialog. */
function useKey(matches: (e: KeyboardEvent) => boolean, action: ((e: KeyboardEvent) => void) | undefined) {
  useEffect(() => {
    const press = (e: KeyboardEvent) => {
      if (!action || !matches(e) || document.querySelector("dialog[open]")) return;
      e.preventDefault();
      // Only the first of several listeners acts, and the code editor never sees the key.
      e.stopImmediatePropagation();
      action(e);
    };
    window.addEventListener("keydown", press, true);
    return () => window.removeEventListener("keydown", press, true);
  });
}

/** Does the same as the main button. No action while that button is disabled. */
export function useSubmitKey(action: (() => void) | undefined) {
  // On a link these keys open a new tab.
  useKey((e) => isSubmitKey(e) && !onLink(e), action && (() => {
    // Interview notes are saved when their field is left, as a click on the button would do.
    const field = document.activeElement;
    if (field instanceof HTMLTextAreaElement) {
      field.blur();
      field.focus();
    }
    action();
  }));
}

export function useBackKey(action: (() => void) | undefined) {
  useKey((e) => isBackKey(e) && !onLink(e), action);
}

/** Speech input can press single keys by accident, so they can be turned off. */
export function singleKeysOn(): boolean {
  try {
    return localStorage.singleKeys !== "off";
  } catch {
    return true;
  }
}

/** A key on its own, which does nothing while the learner types. */
export function useSingleKey(keys: string, action: ((key: string) => void) | undefined) {
  useKey(
    (e) => e.key.length === 1 && keys.includes(e.key.toLowerCase()) && isPlainKey(e) && !e.repeat && !inField(e) && singleKeysOn(),
    action && ((e) => action(e.key.toLowerCase())),
  );
}

/** Left and right move by -1 and 1. Radio buttons and wide code already use these keys themselves. */
export function useArrowKeys(isActive: () => boolean, move: (by: -1 | 1) => void) {
  useKey(
    (e) =>
      (e.key === "ArrowLeft" || e.key === "ArrowRight") && isPlainKey(e) && !e.shiftKey && !inField(e) &&
      !(e.target instanceof Element && e.target.closest("input, .code, .table, .structure-body")) && isActive(),
    (e) => move(e.key === "ArrowLeft" ? -1 : 1),
  );
}

/** For the button that a shortcut presses. */
export const submitKeys = { "aria-keyshortcuts": "Control+Enter Meta+Enter" };
export const backKeys = { "aria-keyshortcuts": "Control+Shift+Enter Meta+Shift+Enter" };

/** Shows the keys next to a button. Assistive technology gets them from the button itself. */
export const Hint = ({ keys }: { keys: string }) => <kbd className="shortcut" aria-hidden="true">{keys}</kbd>;
export const SubmitHint = () => <Hint keys="Ctrl+Enter" />;
