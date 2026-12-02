export const COMPANY_SHORT_NAME = "仁品創課";

// 待業主核定字面。來源：docs/handoff/jpmaker-build-b2/DRAFTS.md §B。
export const companyDraftLabel = "待業主核定字面";

export const aboutCopy = {
  title: "關於我們",
  navLabel: "本頁目錄",
  story: "創辦人故事",
  teachers: "師資",
  contact: "聯絡我們",
  quoteCredit: (name: string) => `—— ${name}`,
  teacherService: (service: string) => `他開的服務：${service}`,
  emailAction: "寫信給我們",
  registeredAddress: "登記地址",
  mapAction: "在 Google 地圖開啟",
  newWindow: "（另開新視窗）",
  servicesAction: "看服務項目",
  coursesAction: "看線上課程",
};

export const servicesCopy = {
  title: "服務項目",
  notice: "價格待確認。請先洽詢，我們回覆報價與時段後，才會建立訂單與付款。",
  how: "洽詢與付款方式",
  navLabel: "服務分類",
  inquiry: {
    stats: "洽詢統計諮詢",
    coaching: "洽詢單人教練班",
    experts: "洽詢跨領域專家服務",
    ltc: "洽詢長照創業輔導",
  },
  emailAction: "寫信洽詢",
  inquirySubject: (service: string) => `詢問：${service}`,
  price: "待確認",
};
