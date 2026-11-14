"use client";

import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { cx } from "@/components/ui/cx";

interface StickyAction {
  href: string;
  text: string;
}

/**
 * 首頁手機底部固定行動列（列高 76px、按鈕 48px）：watchIds 指定的區塊都不在畫面內時才出現；md 以上不顯示。
 * 沒有動畫。data-mobile-purchase-bar 沿用 app/globals.css 的手機底部留白規則。只吃 props。
 */
export function HomeStickyCta({
  label,
  primary,
  secondary,
  watchIds,
}: {
  label: string;
  primary: StickyAction;
  secondary: StickyAction;
  watchIds: string[];
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = watchIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;
    const inView = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) inView.add(entry.target);
        else inView.delete(entry.target);
      }
      setVisible(inView.size === 0);
    });
    for (const t of targets) observer.observe(t);
    return () => observer.disconnect();
  }, [watchIds]);

  return (
    <div
      role="region"
      aria-label={label}
      data-testid="home-sticky-cta"
      data-mobile-purchase-bar
      className={cx(
        "fixed inset-x-0 bottom-0 z-40 h-mobile-cta items-center gap-3 border-t border-line bg-sticky px-4 pb-[env(safe-area-inset-bottom)] md:hidden",
        visible ? "flex" : "hidden",
      )}
    >
      <ButtonLink href={primary.href} className="flex-1" data-testid="sticky-enroll">
        {primary.text}
      </ButtonLink>
      <ButtonLink href={secondary.href} variant="secondary" className="flex-1" data-testid="sticky-contact">
        {secondary.text}
      </ButtonLink>
    </div>
  );
}
