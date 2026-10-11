import type { MetadataRoute } from "next";

// G-06：robots.txt 全擋（另有全站 X-Robots-Tag 與 <meta name="robots">）。
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
