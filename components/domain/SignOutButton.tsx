"use client";

import { Button } from "@/components/ui/Button";
import { clearAllDraftsOnSignOut } from "@/lib/client-store";
import { authCopy } from "@/lib/copy";

export function SignOutButton() {
  return <div className="mt-6 space-y-2">
    <form method="post" action="/auth/signout" onSubmit={() => clearAllDraftsOnSignOut()}>
      <Button type="submit">{authCopy.signout.button}</Button>
    </form>
    <p className="text-sm text-fg-muted">{authCopy.signout.otherDevices}</p>
  </div>;
}
