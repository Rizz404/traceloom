"use client";

import { type ReactNode, useRef } from "react";
import { Link } from "@/i18n/navigation";
import { Hint, useSingleKey } from "./shortcuts";

/** The main link of a passed level. The N key follows it. */
export function NextLevel({ href, children }: { href: string; children: ReactNode }) {
  const link = useRef<HTMLAnchorElement>(null);
  useSingleKey("n", () => link.current?.click());
  return (
    <>
      <Link ref={link} className="button primary" href={href} aria-keyshortcuts="N">{children}</Link>
      <Hint keys="N" />
    </>
  );
}
