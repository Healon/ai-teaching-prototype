import { expect, it } from "vitest";
import { companyContent } from "@/fixtures/company";
import { DEFAULT_PROTO_NOW } from "@/lib/clock";
import { getRepos } from "@/lib/data/get-repos";

it("company repo 提供完整公司資料與 A／B 講師槽位", async () => {
  const ctx = { userId: null, now: DEFAULT_PROTO_NOW };
  const company = await getRepos(ctx).company.get(ctx);
  expect(company).toEqual(companyContent);
  expect(company.name).toContain(company.shortName);
  expect(company.shortName).not.toBe("");
  expect(company.contactEmail).toMatch(/^[^@\s]+@[^@\s]+$/);
  expect(company.address).toContain("信義路五段5號7樓7C-15");
  expect(company.teamIntro).not.toBe("");
  expect(company.logo).toEqual({ src: "/company/logo.png", width: 400, height: 89, alt: company.name });
  expect(company.instructorSlots).toEqual({ A: "hsu", B: "hsiung" });
  for (const teacher of Object.values(company.teachers)) {
    expect(teacher.name).not.toBe("");
    expect(teacher.title).not.toBe("");
    expect(teacher.summary).not.toBe("");
  }
  expect(company.teachers.hsu.photo).toMatchObject({ width: 288, height: 288, alt: company.teachers.hsu.name });
  expect(company.teachers.hsiung.photo).toBeNull();
});

it("公司資料保留待補欄位，且沒有匯款帳號資料", () => {
  expect(companyContent).toMatchObject({ serviceHours: null, taxId: null, phone: null, qr: { target: null } });
  JSON.stringify(companyContent, (key, value) => {
    if (/price/i.test(key)) expect(value, key).toBeNull();
    expect(key).not.toMatch(/account|bank|payment|transfer/i);
    return value;
  });
});

it("復健作品的替代文字與圖上文字相符", () => {
  const image = companyContent.services.experts.items.flatMap(item => item.images)
    .find(image => image.src.endsWith("/p2_11_11.png"));
  expect(image?.alt).toBe("腿部結構設計(復健用)");
});
