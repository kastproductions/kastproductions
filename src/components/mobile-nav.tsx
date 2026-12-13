"use client";

import { MenuIcon } from "lucide-react";
import { type ComponentType, type ReactNode, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type MenuSheetComponent = ComponentType<{ label: string; children: ReactNode }>;

/* The sheet and the dialog behind it are about a third of the script every
 * page would otherwise load, for a menu only a narrow screen shows and only
 * some readers open. The module arrives when a pointer reaches the button or
 * focus lands on it, which is usually before the press that needs it. */
const loadMenuSheet = () =>
  import("./menu-sheet").then((module): MenuSheetComponent => module.MenuSheet);

/*
 * The header's menu button on a narrow screen. Until a reader presses it, it
 * is a plain button; the press loads `MenuSheet`, which takes its place and
 * mounts open. The links are drawn by the header and passed in, so the two
 * lists cannot drift.
 */
export function MobileNav({ label, children }: { label: string; children: ReactNode }) {
  const [MenuSheet, setMenuSheet] = useState<MenuSheetComponent | null>(null);

  if (MenuSheet) return <MenuSheet label={label}>{children}</MenuSheet>;

  return (
    <button
      aria-expanded={false}
      aria-haspopup="dialog"
      aria-label={label}
      className={cn(buttonVariants({ size: "icon-sm", variant: "outline" }), "size-11 md:hidden")}
      onClick={() => {
        void loadMenuSheet().then((component) => setMenuSheet(() => component));
      }}
      onFocus={loadMenuSheet}
      onPointerEnter={loadMenuSheet}
      type="button"
    >
      <MenuIcon aria-hidden="true" />
    </button>
  );
}
