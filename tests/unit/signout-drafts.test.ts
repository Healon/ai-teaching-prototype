import { expect, it } from "vitest";
import { clearAllDraftsOnSignOut } from "@/lib/client-store";

function fakeStorage(): Storage {
  const data = new Map<string, string>();
  return {
    get length() { return data.size; },
    key: i => [...data.keys()][i] ?? null,
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => { data.set(key, value); },
    removeItem: key => { data.delete(key); },
    clear: () => data.clear(),
  };
}

it("clears all local drafts and session checkout phones while preserving other data", () => {
  const local = fakeStorage(), session = fakeStorage();
  const kept = ["proto:v1:m_wang:orders", "proto:v1:m_wang:progress", "proto:v1:m_wang:mails", "proto:v1:m_wang:meta:seeded", "proto:v1:prefs:theme", "outside:draft:test"];
  for (const key of kept) local.setItem(key, "keep");
  local.setItem("proto:v1:m_wang:draft:test", "draft");
  local.setItem("proto:v1:m_chen:draft:test", "draft");
  session.setItem("proto:v1:checkout-phone:/checkout/course/x", "phone");
  session.setItem("proto:v1:checkout-phone:/checkout/course/y:login", "marker");
  session.setItem("outside", "keep");
  expect(clearAllDraftsOnSignOut(local, session)).toBe(4);
  for (const key of kept) expect(local.getItem(key)).toBe("keep");
  expect(local.length).toBe(kept.length);
  expect(session.length).toBe(1);
  expect(session.getItem("outside")).toBe("keep");
});

it("unavailable storage contributes zero without throwing", () => {
  expect(clearAllDraftsOnSignOut()).toBe(0);
  expect(clearAllDraftsOnSignOut(null as unknown as Storage, null as unknown as Storage)).toBe(0);
  const blocked = { ...fakeStorage(), get length(): number { throw new Error("blocked"); } };
  expect(clearAllDraftsOnSignOut(blocked, blocked)).toBe(0);
  const session = fakeStorage();
  session.setItem("proto:v1:checkout-phone:test", "phone");
  expect(clearAllDraftsOnSignOut(blocked, session)).toBe(1);
});
