import type { CompanyServicesDTO, ServiceItemDTO, StatMethodDTO } from "@/lib/data/types";
import { hsiungExpertise } from "./teachers";

// 統計、專家服務及三張教練班卡取自 service_item.asp.html；SPSS 與遊戲學習取自
// class.asp__q_53231b1ef1.html；長照取自 class.asp__q_c2986a0528.html。
export const classroomNote = "實體教學(世貿一館7F 辦公室)";

export const medical3d: ServiceItemDTO = {
  id: "medical-3d",
  title: "醫療3D列印客製化",
  expert: { teacherSlug: "hsiung", title: "護理專家" },
  capacity: null,
  sections: [
    hsiungExpertise,
    {
      heading: "專業服務",
      lines: ["醫護創新課程教具製作", "醫學中心手術產品研發應用", "醫學中心輔具產品研發應用", "醫學中心護具產品研發應用", "醫護材料結構力學研發"],
    },
  ],
  feeLabels: ["諮詢需求", "設計繪圖", "物件製作", "量產費用"],
  price: null,
  images: [
    { src: "/company/3d/p2_11_02.png", width: 268, height: 180, alt: "手指骨折固定器" },
    { src: "/company/3d/p2_11_04.png", width: 268, height: 180, alt: "手指關節組合" },
    { src: "/company/3d/p2_11_05.png", width: 268, height: 180, alt: "認知遊戲設計" },
    { src: "/company/3d/p2_11_11.png", width: 268, height: 180, alt: "腿部結構設計(復健用)" },
  ],
};

export const workplace: ServiceItemDTO = {
  id: "workplace",
  title: "職場生存-如何與小人相處",
  expert: { teacherSlug: "hsu", title: "護理專家" },
  capacity: null,
  sections: [
    {
      heading: "專長領域",
      lines: ["醫療經歷：轉換16個工作單位", "商場經歷：企業家特助", "獲獎：正向領導-國家醫療品質獎"],
    },
    {
      heading: "課程內容",
      lines: [
        "測量授課學員DISC人格，予以解析。",
        "高功能不合作的同事相處之道。",
        "向上溝通技巧。",
        "現職工作狀況諮詢。",
        { text: "Thesilent treatment: 偶然或不經意地呈現唱反調，忽略合理建議等言行不一的行為與態度。", proofread: "TYPO-03" }, // 待校稿：TYPO-03
        { text: "Subtle insults:微妙難捉模的差辱。", proofread: "TYPO-04、TYPO-05" }, // 待校稿：TYPO-04、TYPO-05
        "Stubbornness:無理由的倔強固執。",
        { text: "Failure to finish required tasks: 與不合作樣態，延遲耽擱，理由一堆，刻意不完成工作目標。", proofread: "TYPO-06" }, // 待校稿：TYPO-06
      ],
    },
  ],
  feeLabels: ["線上諮商：2小時"],
  price: null,
  images: [],
};

function coachingItem(id: string, title: string, capacity: string, benefits: string[], outline: string[]): ServiceItemDTO {
  return {
    id,
    title,
    capacity,
    expert: null,
    sections: [
      { heading: "開課可獲得", lines: benefits },
      { heading: "課程大綱", lines: outline, collapsed: true },
    ],
    feeLabels: [],
    price: null,
    images: [],
  };
}

const ltcTitle = "長照創業輔導";
const methods: StatMethodDTO[] = [
  {
    code: "T007",
    group: "單變量分析",
    method: "描述統計、t檢定、變異數分析、Pearson相關及卡方",
    example: "人口學、相關性、兩種不同措施、單一措施前後的成效比較等。",
    price: null,
  },
  {
    code: "T008",
    group: "單變量分析",
    method: "簡單迴歸(直接、逐步…)",
    example: "探討單一成效指標之各種影響程度，使用迴歸方程式說明。",
    price: null,
  },
  {
    code: "T009",
    group: "多元迴歸分析",
    method: "多元迴歸",
    example: "探討多個成效指標之各種影響程度，使用迴歸方程式說明。",
    price: null,
  },
  {
    code: "T010",
    group: "多元迴歸分析",
    method: "二因子以上變異數分析、共變數分析",
    example: "探討多個成效指標之各種影響程度，使用迴歸方程式說明，並進行多因子比較與討論交互作用。",
    price: null,
  },
  {
    code: "T011",
    group: "多變量",
    method: "典型相關、區別分析、集群",
    example: "探討多個類別變項之各種影響程度。",
    price: null,
  },
  {
    code: "T012",
    group: "多變量",
    method: { text: "多變量變異數分析、結構方程式HLM、廣義估計方程式GEE", proofread: "TYPO-11" }, // 待校稿：TYPO-11
    example: "探討單個或多個變項之重複測量。",
    price: null,
  },
];

export const companyServices: CompanyServicesDTO = {
  stats: {
    id: "stats",
    title: "統計諮詢",
    intro: "本公司專家將協助您在撰寫論文、研究設計、資料蒐集與校正、統計方法、結果之判讀與撰寫、統計軟體之應用等問題，可提供相關之研究、統計諮詢。",
    methods,
    projectTiers: [
      { label: "初階專案", description: "單變量至3組比較之統計分析" },
      { label: "中階專案", description: { text: "單變量線性回歸之統計分析", proofread: "TYPO-10" } }, // 待校稿：TYPO-10
      { label: "高階專案", description: "多變量GEE以上" },
    ],
    projectTotal: "總價格：與顧客線上諮詢後，依照專案複雜度與原始資料完整性，以決定總報價金額。",
    packageInquiry: { text: "可因您研究需求而有包套式之優惠價格，詳者請洽E-mail至（{email}）", proofread: "TYPO-07" }, // 待校稿：TYPO-07
  },
  coaching: {
    id: "coaching",
    title: "單人教練班",
    commonTerms: [
      { label: "上課方式", value: classroomNote },
      { label: "可預約時段", value: "平日、假日可預約：W1~W6" },
      { label: "時數", value: "3小時(180mins)" },
    ],
    items: [
      coachingItem("coaching-spss", "統計SPSS實作衝刺班", "1-3人", ["協助安裝SPSS試用版", "提供SPSS使用步驟說明表"], [
        "簡述統計面面觀",
        "描述性統計VS推論性統計之介紹",
        "實際操作：SPSS資料建檔、除錯、常態性檢定與單變項檢定之操作",
        "可預先客製化課程。",
      ]),
      coachingItem("coaching-game", "遊戲學習教案設計班", "1-6人", [
        "提供教育桌遊設計自我檢核卡",
        "送一套空白卡牌、牌套、可愛搶答鈴一顆",
        "提供2-plus桌遊公司折扣優惠",
      ], [
        "遊戲化認知機制介紹",
        "多款桌遊試玩體驗-配對、排序、組合、線索",
        "心智圖引導設計與發想教案",
        "簡易卡牌製作教學",
        "可預先客製化(教育桌遊設計或遊戲化教案)",
      ]),
      coachingItem("coaching-teaching", "教學技巧-五大教學法", "1-4人", ["提供五大教學心法", "送可愛小手拍2組"], [
        "五大教學法介紹-問答、個案討論、圖影片、演練法、小組討論",
        "心智圖引導個人教案設計",
        "簡報設計調整",
        "網路圖影片下載與剪輯教學",
        "現場短試教，調教運課語調、節奏、互動技巧",
        "可預先客製化課程",
      ]),
      // 待校稿：TYPO-15。課綱只排除價格字樣「免費」。
      coachingItem("coaching-workspace", "google workspace實作班", "1-4人", ["提供操作步驟說明"], [
        "google相關雲端行政高效率工具與技巧",
        "快速與關鍵搜尋技巧",
        "日曆活動",
        "Keep記事活動",
        "雲端會議meet+Jamboard白板活用",
        "Chrome好用擴充功能",
        "雲端文件活用",
        "雲端簡報快速製作-圖片＋影片插入",
        "雲端表單-自動計分考題與問卷回收技巧",
        "雲端試算表-公式設計",
      ]),
      // 只取桌遊品項，省略原文括號裡的市價。
      coachingItem("coaching-board-game", "心理桌遊-運課班", "1-4人", ["送2-plus『換言一新』桌遊一組"], [
        "學習善用心理桌遊與回饋技巧",
        "實際教導運課步驟，由淺入深",
        "善用人際團體治療指導語",
        "演練正向回饋技巧",
        "可用於職場團隊建立、新人壓力調適、個人自我察覺等活動中",
        "可增加專業講師帶團隊活動之技能",
      ]),
    ],
  },
  experts: { id: "experts", title: "跨領域專家服務", items: [medical3d, workplace] },
  ltc: {
    id: "ltc",
    title: ltcTitle,
    regions: "北區、中區、南區",
    item: {
      id: "ltc-advisory",
      title: ltcTitle,
      expert: null,
      capacity: null,
      sections: [{
        heading: "專長領域",
        lines: [
          "居家護理所開設諮商",
          { text: "住宿型長照中心開設諮商位", proofread: "TYPO-02" }, // 待校稿：TYPO-02
        ],
      }],
      feeLabels: ["線上諮詢（google meet）", "到府環境評估與指導創業文件撰寫"],
      price: null,
      images: [],
    },
  },
};
