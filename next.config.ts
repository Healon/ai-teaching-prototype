import type { NextConfig } from "next";

// G-01：沒有原型旗標就不允許啟動或建置（dev／build／start 都會讀這個檔）。
if (process.env.PROTOTYPE !== "1") {
  throw new Error(
    "[G-01] 缺少原型旗標 PROTOTYPE=1，拒絕啟動／建置。請執行 `cp .env.example .env.local`（見 README）。",
  );
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  turbopack: { root: import.meta.dirname },
  // G-06：所有回應都不得被索引。
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
