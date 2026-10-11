// 公開目錄 fixture（伺服端）。全部為示意內容（工作計畫 §7.2、設計計畫 §12.7）；
// 講師一律以槽位「A／B」表示，不含任何真實姓名或單位。
import type { CourseDTO } from "@/lib/data/types";

const DEMO_NOTE = "示意內容：本課程資料為原型示範，不是正式開課資訊";

export const ATA_COURSE_ID = "6f1c2a90-3b7e-4d1a-9c55-0a7e2b4d8e01";
export const AWB_COURSE_ID = "9d2e4b17-5c3a-4f68-8e21-3b6a7c9d0f12";

export const academicTeachingAgent: CourseDTO = {
  id: ATA_COURSE_ID,
  slug: "academic-teaching-agent",
  title: "學術教學 Agent",
  subtitle: "用 NotebookLM 與 Gemini Gem 做人機協作",
  summary:
    "把一疊文獻變成有出處的重點，再交給自己設定的 AI 助手產出教案草稿——哪些交給 AI、哪些一定要自己判斷，一次講清楚。",
  descriptionMd: "materials/ata-description.md",
  categoryId: "cat_ai_teaching",
  categoryName: "AI 教學應用",
  price: 2400,
  durationDays: 90,
  trailer: { videoUid: "mock-trailer-ata", title: "第 1 單元精華（獨立剪輯短版）" },
  previewVideo: {
    src: "/media/sample-clip.mp4",
    poster: "/media/sample-clip-poster.jpg",
    label: "示範影片（僅示意）",
  },
  status: "published",
  publishedAt: "2026-10-01T10:00:00+08:00",
  coverPath: null,
  highlights: [
    "分清楚學術報告與教案中，哪些步驟適合交給 AI、哪些必須自己判斷",
    "用 NotebookLM 匯入文獻，產生附出處的摘要與比較表",
    "回頭查核 AI 摘要的出處與錯誤",
    "用 Gemini Gem 設定教案助手的指示與輸出格式",
    "把文獻重點轉成報告大綱與教案草稿",
  ],
  audience:
    "需要用 AI 整理文獻、製作教材或教案的成人學習者；會基本電腦操作、有 Google 帳號即可，不需寫程式。",
  chapters: [
    { title: "第一章　觀念：人機協作的分工", lessonIds: ["l_ata01"] },
    { title: "第二章　NotebookLM：讀文獻、留出處", lessonIds: ["l_ata02", "l_ata03"] },
    { title: "第三章　Gemini Gem：從文獻到教案", lessonIds: ["l_ata04", "l_ata05", "l_ata06"] },
  ],
  faq: [
    {
      q: "課程可以看多久？",
      a: "管理員確認付款並開通後，可觀看 90 天（期限為示意值，正式期限待業主提供）。",
    },
    {
      q: "要怎麼付款？",
      a: "付款方式為銀行轉帳。按「立即購買」進入確認購買頁，填寫手機號碼、勾選同意條款後建立訂單；收款帳號會在訂單頁顯示。請在 7 天內轉帳，並回報您轉出帳號的後五碼，管理員核對無誤後開通。",
    },
    {
      q: "需要會寫程式嗎？",
      a: "不需要。會基本電腦操作、有 Google 帳號即可。",
    },
    {
      q: "可以退款嗎？",
      a: "開通影片觀看權限後，原則上不提供自願性退款。尚未開通的訂單、系統錯誤、重複轉帳等情形，請與我們聯絡。（此為示意文字，正式條款待專業審定。）",
    },
  ],
  demoNote: DEMO_NOTE,
  placeholderFields: ["category", "price", "durationDays", "cover", "audience", "instructorBio"],
  instructors: ["A", "B"],
};

/** 對照課：無試看、永久觀看（設計計畫 §12.7.4）。 */
export const aiWritingBasics: CourseDTO = {
  id: AWB_COURSE_ID,
  slug: "ai-writing-basics",
  title: "（示範）AI 寫作入門",
  subtitle: "用 AI 起草、修改與查核日常文件",
  summary: "對照用的示範課：沒有試看影片、開通後永久觀看。",
  descriptionMd: "materials/awb-description.md",
  categoryId: "cat_ai_teaching",
  categoryName: "AI 教學應用",
  price: 2400,
  durationDays: null,
  trailer: null,
  previewVideo: null,
  status: "published",
  publishedAt: "2026-09-01T10:00:00+08:00",
  coverPath: null,
  highlights: ["學會把需求寫成清楚的指示", "逐段修改 AI 初稿", "查核 AI 寫出的事實"],
  audience: "想用 AI 輔助日常寫作的成人學習者。",
  chapters: [{ title: "第一章　基本功", lessonIds: ["l_awb01", "l_awb02", "l_awb03"] }],
  faq: [{ q: "課程可以看多久？", a: "開通後永久觀看（示意值）。" }],
  demoNote: DEMO_NOTE,
  placeholderFields: ["category", "price", "cover", "audience"],
  instructors: ["A"],
};

export const courses: CourseDTO[] = [academicTeachingAgent, aiWritingBasics];
