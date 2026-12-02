import type { CompanySectionDTO, TeacherSlug } from "@/lib/data/types";

// 許瀚仁取自 teacher.asp.html；熊忠磊取自 service_item.asp.html。
export const hsuTeaching = [
  "授課領域-授課時數已達1000小時以上",
  "N3,N4輔導工作坊/創新教學/遊戲學習/正向領導/溝通技巧/醫療護身術",
] as const;

export const hsiungExpertise: CompanySectionDTO = {
  heading: "專長領域",
  lines: [
    "機械結構3D繪圖",
    "醫護工具創新設計",
    { text: "3D列印技術(積體製造法)", proofread: "TYPO-09" }, // 待校稿：TYPO-09
    "機械加工",
  ],
};

export const teacherSections: Record<TeacherSlug, CompanySectionDTO[]> = {
  hsu: [
    { heading: hsuTeaching[0], lines: [hsuTeaching[1]] },
    {
      heading: "學歷",
      lines: [
        "輔仁大學護理學系",
        "臺灣科技大學博士生-應用科技研究所(數位學習與教育科技組)",
        "國防醫學院護理學碩士-社區精神護理組",
      ],
    },
    {
      heading: "臨床醫療經歷-22年",
      lines: ["護理科主任", "護理部副主任", "護理教學督導", "外科加護病房-護理長", "急性精神科病房-護理長", "內科病房-護理長"],
    },
    {
      heading: "專業團體經歷",
      collapsed: true,
      lines: ["護理師學會代表、護理師公會代表", "第九屆精神護理學會候補監事", "第五屆護理資訊學會理事", "國際醫療資訊協會台灣學生代表"],
    },
    {
      heading: "證照",
      collapsed: true,
      lines: [
        "教育部講師： 講字第141934號",
        "翻轉學習3.0第1級國際認證- FLGlobal(11627182)",
        "精神衛生臨床護理專家：精衛護字1020114號",
        "中華團體心理治療學會-團體心理治療師三部曲完訓",
        "第六屆初階動物輔助治療師",
        "2015年巴西柔術國際賽亞軍",
        "2012~2019俄羅斯軍事格鬥systema系統持續訓練",
      ],
    },
    {
      heading: "特殊成就",
      collapsed: true,
      lines: [
        "2020年護理學會邀請視訊課程：醫療護身術，護理教育-遊戲式學習",
        { text: "2018年 SNQ國家品質標章-護理領導管理：護理權變領導不慈禧", proofread: "TYPO-12" }, // 待校稿：TYPO-12
        "2018年遊戲式學習三軍醫院創CPR擬真教學-蘋果日報採訪",
        "2015年榮獲慈月基金會-南丁格爾團體獎",
        "2015年榮獲救國團社會優秀青年",
        "2014年SNQ國家品質銀獎『生命轉轍守護者-重症末期整合護理照護模式』",
        "2014年榮獲精神護理學會創新貢獻獎",
        "2014~2018年醫療暴力防身教育-Pop Radio廣播，蘋果動新聞，中天新聞，ＴＶＢＳ新聞，三立新聞等專訪",
      ],
    },
    {
      heading: "著作",
      collapsed: true,
      lines: [
        "2019年5月出版『精神科護理概論-醫療護身術於精神護理之應用』，台北，華杏。",
        "2018年4月出版『護病溝通：臨床應用技巧與案例探討』，台北，華杏。",
        "Hsu, H. J., Weng, W. K., Chou, Y. L., & Huang, P. W. (2018). Mobile Augmented Reality as Usability to Enhance Nurse Prevent Violence Learning Satisfaction. Studies in health technology and informatics, 250, 75-76.",
      ],
    },
  ],
  hsiung: [
    hsiungExpertise,
    { heading: "學歷", lines: ["木柵高工-機械科", "長庚科技大學-護理系", "台北醫學大學護研所-精神衛生"] },
    // TYPO-14：依規格移除舊版面用來撐寬的字間空格。
    { heading: "證照", lines: ["護理師證書", "機械加工丙級", "機械繪圖丙級"] },
  ],
};
