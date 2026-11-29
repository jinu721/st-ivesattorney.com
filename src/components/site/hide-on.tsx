"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Renders children everywhere except under the given path prefixes.
 * Used to drop the main site header/footer on design-preview pages,
 * which bring their own.
 */
export function HideOn({ prefixes, children }: { prefixes: string[]; children: ReactNode }) {
  const pathname = usePathname();
  if (prefixes.some((p) => pathname.startsWith(p))) return null;
  return <>{children}</>;
}
