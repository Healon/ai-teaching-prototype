/**
 * 文案集中（工作計畫 §4.1 lib/copy）。狀態、錯誤、信件文案於 PM1 起陸續移入。
 * 站名與公司名：預設中性示範名（工作計畫 §7.1）；實際字串只由部署設定帶入，不寫進 repo。
 */
import type { ProtoIdentity } from "@/lib/data/types";

export const SITE_NAME_DEMO = "示範課程網";
export const COMPANY_NAME_DEMO = "示範有限公司";

export const prototypeBanner = {
  label: "原型",
  /** 使用者 PM0 指示的固定標示 */
  headline: "原型：示意內容，非正式產品",
  /** 工作計畫 §5 G-08／設計計畫 §12.4 的色帶文字 */
  notice: "原型｜示範資料，非正式網站",
  singleBrowser: "本原型的資料只存在這個瀏覽器，換瀏覽器或裝置看不到。",
  identityLabel: "示範身分",
  simTimeLabel: "模擬時間",
  simTimeDefaultSuffix: "（預設）",
  /** 非預設模擬時間時固定顯示（G-08） */
  simTimeActivePrefix: "目前為模擬時間：",
} as const;

export const identityNames: Record<ProtoIdentity, string> = {
  guest: "訪客",
  m_wang: "王淑芬（示範）",
  m_chen: "陳柏宇（示範）",
  m_chang: "張雅婷（示範）",
  m_new: "新註冊（示範）",
  admin: "示範管理員",
};

export const themeToggle = {
  /** 固定標籤＋aria-pressed（設計計畫 §8.11，CR M-13） */
  label: "淺色模式",
} as const;

export const skipLink = "跳到主要內容";

export const instructorPlaceholders = {
  A: "講師 A",
  B: "講師 B",
} as const;

export const instructorModeLabels = {
  anonymous: "匿名（預設，anonymous）",
  owner: "業主本人署名（owner）",
} as const;

/** 缺少業主內容的欄位統一標記（工作計畫 §7.2） */
export const PLACEHOLDER_TEXT = "佔位，待業主提供";

export const courseCopy = {
  demoBannerTitle: "示範課程頁",
  demoBannerBody: "這是原型的示範頁面：課程名稱、單元、價格與講師全部是示意內容，不是正式開課資訊，也不會真的收款。",
  buy: "立即購買",
  refundNote: "開通影片觀看權限後不退款。",
  paymentNotice: "付款後需等管理員核對，確認無誤才會開通。逾期未付款，訂單會自動失效，不會收費。",
  steps: [
    { title: "建立訂單", detail: "確認課程與金額" },
    { title: "7 天內轉帳", detail: "收款帳號在訂單頁" },
    { title: "回報轉帳", detail: "填寫轉出帳號後五碼" },
    { title: "核款後開通", detail: "管理員確認後開始計時" },
  ],
} as const;
