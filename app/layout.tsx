import "@fontsource/noto-sans-tc/400.css";
import "@fontsource/noto-sans-tc/700.css";
import "./globals.css";

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { cookies, headers } from "next/headers";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/domain/SiteFooter";
import { SiteHeader } from "@/components/domain/SiteHeader";
import { AccountMenu } from "@/components/domain/AccountMenu";
import { DemoPanel } from "@/components/prototype/DemoPanel";
import { getRepos } from "@/lib/data/get-repos";
import { parseHostMode, hostPanelAvailable } from "@/lib/host-mode";
import { resolveInstructorMode } from "@/lib/instructor";
import { instructorModeLabels } from "@/lib/copy";
import { PrototypeBanner } from "@/components/prototype/PrototypeBanner";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { getRequestCtx, getSignupAccount, getVerifyBranch } from "@/lib/auth-proto";
import { isDefaultProtoNow } from "@/lib/clock";
import { authCopy, identityNames, prototypeBanner, SITE_NAME_DEMO, skipLink } from "@/lib/copy";
import { sanitizeNext } from "@/lib/rules/auth";
import { formatTaipeiDateTime } from "@/lib/format";
import { parseTheme, THEME_COOKIE } from "@/lib/theme";

// Poppins 600／700（latin）自我託管：檔案取自 @fontsource/poppins（OFL），見 docs/pm0-notes.md 字體一節。
const poppins = localFont({
  src: [
    { path: "./fonts/poppins-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: { default: `${SITE_NAME_DEMO}（原型）`, template: `%s｜${SITE_NAME_DEMO}（原型）` },
  description: prototypeBanner.headline,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const jar = await cookies();
  const themeCookie = jar.get(THEME_COOKIE)?.value;
  const theme = parseTheme(themeCookie);
  const ctx = await getRequestCtx();
  const verifyBranch = await getVerifyBranch();
  const account = await getSignupAccount();
  const next = sanitizeNext((await headers()).get("x-proto-path"));
  const nextQuery = next ? `?next=${encodeURIComponent(next)}` : "";
  const accountLabel = ctx.identity === "m_new" && account?.name ? `${account.name}（示範）` : identityNames[ctx.identity];
  const authLinks = ctx.identity === "guest"
    ? [
        { href: `/login${nextQuery}`, label: authCopy.header.login, testId: "header-login" },
        { href: `/signup${nextQuery}`, label: authCopy.header.signup, testId: "header-signup" },
      ]
    : undefined;
  const available=hostPanelAvailable(parseHostMode(process.env.PROTO_HOST_PANEL),jar.get("proto_host")?.value);
  const seed=available?await getRepos(ctx).seed.get(ctx):null;

  return (
    <html lang="zh-Hant-TW" data-theme={theme} className={poppins.variable}>
      <body>
        <a
          href="#main"
          className="absolute -top-16 left-3 z-[200] rounded-md bg-focus px-4 py-2.5 font-bold text-page no-underline focus:top-3 light:text-on-cta"
        >
          {skipLink}
        </a>
        <PrototypeBanner
          panel={seed?<DemoPanel identity={ctx.identity} verifyBranch={verifyBranch} now={ctx.now} seed={seed} instructor={instructorModeLabels[resolveInstructorMode()]}/>:undefined}
          identityName={identityNames[ctx.identity]}
          simTimeText={formatTaipeiDateTime(ctx.now)}
          simTimeIsDefault={isDefaultProtoNow(ctx.now)}
        />
        <SiteHeader
          menuLinks={authLinks}
          menuExtra={authLinks ? undefined : <AccountMenu label={accountLabel} />}
          siteName={SITE_NAME_DEMO}
          siteTag="（原型）"
          nav={[
            { href: "/", label: "首頁" },
            { href: "/courses", label: "課程" },
            { href: "/me", label: "我的學習" },
            { href: "/dev", label: "示範工具" },
          ]}
          actions={<>
            {authLinks ? <div className="hidden items-center gap-2 md:flex">
              {authLinks.map((l) => <Link key={l.testId} href={l.href} data-testid={l.testId} className="flex min-h-tap items-center text-sm">{l.label}</Link>)}
            </div> : <div className="hidden md:block"><AccountMenu label={accountLabel} /></div>}
            <ThemeToggle initialTheme={theme} hasCookie={themeCookie !== undefined} />
          </>}
        />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter siteName={`${SITE_NAME_DEMO}（示範）`} note={`${prototypeBanner.headline}。不收集真實個資、不連真實服務、不收款。`} />
      </body>
    </html>
  );
}
