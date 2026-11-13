"use client";

import { useRef } from "react";
import { Menu } from "@/components/ui/Menu";
import { clearAllDraftsOnSignOut } from "@/lib/client-store";
import { authCopy } from "@/lib/copy";

export function AccountMenu({ label }: { label: string }) {
  const form = useRef<HTMLFormElement>(null);
  function signOut() {
    clearAllDraftsOnSignOut();
    form.current?.requestSubmit();
  }
  return <div data-testid="account-menu">
    <Menu label={label} items={[{ label: authCopy.signout.button, onSelect: signOut }]} />
    <form ref={form} method="post" action="/auth/signout" hidden />
  </div>;
}
