"use client";

/** 唯一存放的資料是 typed phone 字串；登入標記以移到另一個鍵表達。 */
type PhoneStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;
function session(): PhoneStorage | null {
  try { return typeof window === "undefined" ? null : window.sessionStorage; } catch { return null; }
}

export function createCheckoutPhoneHold(checkoutPath: string, injected?: PhoneStorage) {
  const draftKey = `proto:v1:checkout-phone:${checkoutPath}`;
  const loginKey = `${draftKey}:login`;
  function access<T>(fn: (store: PhoneStorage) => T): T | null {
    try { const store = injected ?? session(); return store ? fn(store) : null; } catch { return null; }
  }
  const clear = () => { access((s) => { s.removeItem(draftKey); s.removeItem(loginKey); }); };
  return {
    write(phone: string) { access((s) => { if (phone) s.setItem(draftKey, phone); else s.removeItem(draftKey); }); },
    markLogin() { access((s) => { const phone = s.getItem(draftKey); if (phone) s.setItem(loginKey, phone); s.removeItem(draftKey); }); },
    restore() { return access((s) => { const phone = s.getItem(loginKey); s.removeItem(loginKey); s.removeItem(draftKey); return phone; }); },
    leave(goingToLogin: boolean) { if (goingToLogin) access((s) => s.removeItem(draftKey)); else clear(); },
    clear,
  };
}
