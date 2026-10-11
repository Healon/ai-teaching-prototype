/**
 * Repo 介面（工作計畫 §4.2）：每個方法帶 ctx；方法簽名與技計 Server Action 對齊，
 * 讓正式版改寫限縮在容器層。PM0 只定義公開目錄；會員狀態類 repo 於 PM2～PM5 擴充。
 */
import type { BundleDTO, CourseDTO, LessonDTO, RequestCtx } from "./types";

export interface CatalogRepo {
  listCourses(ctx: RequestCtx): Promise<CourseDTO[]>;
  getCourseBySlug(ctx: RequestCtx, slug: string): Promise<CourseDTO | null>;
  listLessons(ctx: RequestCtx, courseId: string): Promise<LessonDTO[]>;
  getBundleBySlug(ctx: RequestCtx, slug: string): Promise<BundleDTO | null>;
}

export interface Repos {
  catalog: CatalogRepo;
}
