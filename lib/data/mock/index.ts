/** mock 實作：伺服端讀 fixtures（PM0 為空目錄骨架）。 */
import { bundles } from "@/fixtures/catalog/bundles";
import { courses } from "@/fixtures/catalog/courses";
import { lessons } from "@/fixtures/catalog/lessons";
import type { Repos } from "../repos";

export function createMockRepos(): Repos {
  return {
    catalog: {
      async listCourses() {
        return courses.filter((c) => c.status === "published");
      },
      async getCourseBySlug(_ctx, slug) {
        return courses.find((c) => c.slug === slug && c.status === "published") ?? null;
      },
      async listLessons(_ctx, courseId) {
        return lessons.filter((l) => l.courseId === courseId).sort((a, b) => a.position - b.position);
      },
      async getBundleBySlug(_ctx, slug) {
        return bundles.find((b) => b.slug === slug) ?? null;
      },
    },
  };
}
