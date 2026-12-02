"use client";

/** 首次建立的 cookie 必須先進瀏覽器，另一分頁才能開始同一份報價的異動。 */
export function withServiceMutation<T>(mutate: () => Promise<T>): Promise<T> {
  return navigator.locks ? navigator.locks.request("proto-service-mutation", mutate) : mutate();
}
