import type { CompanyContentDTO } from "@/lib/data/types";
import { COMPANY_SHORT_NAME } from "@/lib/copy/company";
import { classroomNote, companyServices, medical3d, workplace } from "./services";
import { hsiungExpertise, hsuTeaching, teacherSections } from "./teachers";

const address = "110台北市信義區信義路五段5號7樓7C-15";
const founderName = "許瀚仁";
const founderTitle = "創辦人";
const founderCaption = `${founderTitle} ${founderName}`;

// 公司公開資料。團隊簡介取自 index.asp.html 首張輪播，師資分別取自 teacher.asp.html 與 service_item.asp.html。
export const companyContent: CompanyContentDTO = {
  name: "仁品創課有限公司",
  shortName: COMPANY_SHORT_NAME,
  contactEmail: "jpmaker1688@gmail.com",
  address,
  transit: "淡水信義線(往象山)：台北101/世貿站由1號出口，步行2分鐘",
  classroomNote,
  registeredAddress: "臺北市內湖區民權東路六段 180 巷 42 弄 6 號 3 樓之 1",
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  serviceHours: null,
  taxId: null,
  phone: null,
  teamIntro: "我們團隊匯集各領域專家在創新教育、學術報告、研究設計、統計分析等，具教學熱忱與豐富學經歷，期望協助護理同袍們在職涯發展，薪資進階之外，並提升整體護理界專業素養。",
  founderName,
  founderTitle,
  founderQuote: "只有錢跟知識不會背叛你",
  // about.asp.html；依 Q19 只移除線上購物服務片語與其前方逗號。
  founderStory: [
    "許瀚仁執行長的護理職涯，從大學時護理導論被當掉重修，之後能成功擔任護理主任職務。從護理新人到高階主管的職涯成長過程中，有許多領域的專家貴人提供協助，許執行長本人也積極擁有很多斜槓能力與證照，常說的一句話就是：『只有錢跟知識不會背叛你』，因此創辦公司目的就是希望幫助更多護理界朋友能成功，完善自己。",
    { text: "營運首度在學術領域提供專家團隊，未來會納入更多臨床實戰專家在創業、教學、評鑑、長照、職護、特護等不斷擴充，還會提供創新教具、護理專利等各式臨床好用之物品。公司平台提供護理人才專業斜槓、能成長、能獲利，打造更好的人生。", proofread: "TYPO-13" }, // 待校稿：TYPO-13
  ],
  founderPhoto: {
    desktop: { src: "/company/founder-3x4.jpg", width: 840, height: 1120, alt: founderCaption },
    mobile: { src: "/company/founder-4x5.jpg", width: 720, height: 900, alt: founderCaption },
  },
  logo: { src: "/company/logo.png", width: 400, height: 89, alt: "仁品創課有限公司" },
  qr: { src: null, target: null, targetLabel: null },
  instructorSlots: { A: "hsu", B: "hsiung" },
  teachers: {
    hsu: {
      slug: "hsu",
      slot: "A",
      name: founderName,
      title: "執行長",
      summary: hsuTeaching.join("\n"),
      photo: { src: "/company/founder-1x1.jpg", width: 288, height: 288, alt: founderName },
      sections: teacherSections.hsu,
      serviceLink: workplace.title,
    },
    hsiung: {
      slug: "hsiung",
      slot: "B",
      name: "熊忠磊",
      title: "護理專家",
      // 待校稿：TYPO-09
      summary: hsiungExpertise.lines.map((line, index) => `${index + 1}.${typeof line === "string" ? line : line.text}`).join("\n"),
      photo: null,
      sections: teacherSections.hsiung,
      serviceLink: medical3d.title,
    },
  },
  services: companyServices,
};
