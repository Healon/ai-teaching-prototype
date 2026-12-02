// 首頁文案（docs/plan/HOME_plan.md），公司原文由 company repo 提供。
// 金流字樣、退款／退費說明、人名、單位名、外部網址、emoji 都不得出現在本檔（tests/unit/home-content.test.ts）。
// 第 1 批新增字面待業主核定（docs/handoff/jpmaker-build-b1/DRAFTS.md A 節）。

export interface HomeCopy {
  metaTitle: string;
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    featuredLabel: string;
    featuredLink: string;
  };
  audience: { title: string; items: string[] };
  courses: { title: string; lead: string; format: string; more: string };
  outcomes: { title: string; lead: string; outlineLink: string };
  steps: { title: string; label: string; afterNote: string };
  instructors: { title: string; badge: string; note: string };
  about: { title: (shortName: string) => string; companyLink: string; servicesLink: string };
  faq: { title: string; items: Array<{ q: string; a: string }> };
  contact: { title: string; lead: string; primaryCta: string; secondaryCta: string };
  info: { label: string };
  sticky: { label: string; primaryCta: string; secondaryCta: string };
}

export const homeCopy: HomeCopy = {
  metaTitle: "首頁",
  hero: {
    eyebrow: "給一般成人的 AI 實作課",
    title: "跟著做，把 AI 用進你的工作與教學",
    lead: "不需寫程式，會基本電腦操作就能開始，一步一步做出自己的成果。",
    primaryCta: "報名課程",
    secondaryCta: "單位或團體洽詢",
    featuredLabel: "主打課程（示範）",
    featuredLink: "看課程內容",
  },
  audience: {
    title: "適合這樣的你",
    items: [
      "聽說 AI 很好用，打開之後卻不知道該問什麼。",
      "AI 給的答案看起來很像樣，但不確定哪裡可以相信。",
      "網路教學很多，看完還是不知道怎麼用在自己的工作上。",
      "想整理資料、寫文件或備課，每次都花太多時間。",
    ],
  },
  courses: {
    title: "課程",
    lead: "示範資料：課程內容皆為示意，不是正式開課資訊。",
    format: "線上影片課",
    more: "看所有課程",
  },
  outcomes: {
    title: "學完帶走什麼",
    lead: "各課程的學習重點（示範資料），完整單元列在課程大綱。",
    outlineLink: "看完整課程大綱",
  },
  steps: {
    title: "課程怎麼進行",
    label: "報名到開始上課 4 步驟",
    afterNote: "開通後，到「我的學習」依觀看期限隨時上課。",
  },
  instructors: {
    title: "講師",
    badge: "示意內容",
    note: "兩位講師的姓名與經歷為真實資料；本站示範課程的課名、大綱與價格為示意內容，不代表兩位老師目前開設這些課程。",
  },
  about: {
    title: (shortName) => `關於${shortName}`,
    companyLink: "認識我們",
    servicesLink: "看服務項目",
  },
  faq: {
    title: "常見問題",
    items: [
      {
        q: "怎麼報名？",
        a: "在課程頁按「立即購買」，填寫手機號碼並勾選同意條款後建立訂單。收款帳號會在訂單頁顯示。",
      },
      {
        q: "要怎麼付款？",
        a: "付款方式為銀行轉帳。建立訂單後請在 7 天內轉帳，並在訂單頁上傳轉帳截圖、填寫您轉出帳號的後五碼。逾期未回報，訂單會自動失效，不會收費。",
      },
      {
        q: "付款後多久可以開始上課？",
        a: "管理員核對轉帳無誤後就會開通，並寄信通知您。",
      },
      {
        q: "可以開發票嗎？",
        a: "可以。核款後由主辦單位人工開立電子發票，並寄到您的通知信箱；需要統編與抬頭，請在確認購買頁填寫。",
      },
      {
        q: "需要會寫程式嗎？",
        a: "不需要。會基本電腦操作就能開始；各課程要準備的帳號或工具，寫在課程頁的「適合對象」。",
      },
      {
        q: "是線上課還是實體課？",
        a: "目前提供的是線上影片課程。開通後在「我的學習」觀看，不需要到現場。實體的單人教練班與諮詢服務，請看『服務項目』頁。",
      },
      {
        q: "課程費用是多少？",
        a: "各課程的價格寫在課程頁與確認購買頁；目前顯示的是示意價格。",
      },
      {
        q: "單位或團體可以洽詢嗎？",
        a: "可以。請按本頁下方的「單位或團體洽詢」來信，說明單位類型、人數與需求。",
      },
    ],
  },
  contact: {
    title: "準備好開始了嗎？",
    lead: "個人學習可以直接報名；單位或團體想了解課程安排，歡迎來信洽詢。",
    primaryCta: "報名課程",
    secondaryCta: "單位或團體洽詢",
  },
  info: { label: "聯絡資訊" },
  sticky: { label: "快速報名與洽詢", primaryCta: "報名課程", secondaryCta: "洽詢" },
};
