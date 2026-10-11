// 單元 fixture（穩定 ID `l_…`）。plannedMinutes 為示意時長（設計計畫 §14 I-37：正式版無此欄位）。
import type { LessonDTO } from "@/lib/data/types";
import { ATA_COURSE_ID, AWB_COURSE_ID } from "./courses";

const ata = (n: number, title: string, plannedMinutes: number): LessonDTO => ({
  id: `l_ata0${n}`,
  courseId: ATA_COURSE_ID,
  position: n,
  title,
  videoUid: `mock-ata0${n}`,
  plannedMinutes,
});

const awb = (n: number, title: string, plannedMinutes: number): LessonDTO => ({
  id: `l_awb0${n}`,
  courseId: AWB_COURSE_ID,
  position: n,
  title,
  videoUid: `mock-awb0${n}`,
  plannedMinutes,
});

export const lessons: LessonDTO[] = [
  ata(1, "人機協作：學術報告裡 AI 能做什麼、不能做什麼", 12),
  ata(2, "NotebookLM 實作（一）：匯入文獻、建立筆記本", 18),
  ata(3, "NotebookLM 實作（二）：有出處的摘要與查核", 18),
  ata(4, "Gemini Gem 實作：建立您的教案助手", 18),
  ata(5, "從文獻到教案：產出報告大綱與教案草稿", 16),
  ata(6, "總整理：人機協作檢查清單與常見錯誤", 8),
  awb(1, "把需求寫成清楚的指示", 10),
  awb(2, "逐段修改 AI 初稿", 12),
  awb(3, "查核 AI 寫出的事實", 10),
];
