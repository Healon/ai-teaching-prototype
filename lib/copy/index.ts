/**
 * 文案集中（工作計畫 §4.1 lib/copy）。狀態、錯誤、信件文案於 PM1 起陸續移入。
 * 站名與公司名：預設中性示範名（工作計畫 §7.1）；實際字串只由部署設定帶入，不寫進 repo。
 */
import type { ProtoIdentity } from "@/lib/data/types";

export const SITE_NAME_DEMO = "示範課程網";
export const COMPANY_NAME_DEMO = "示範有限公司";

export const prototypeBanner = {
  label: "原型",
  /** 使用者 PM0 指示的固定標示 */
  headline: "原型：示意內容，非正式產品",
  /** 工作計畫 §5 G-08／設計計畫 §12.4 的色帶文字 */
  notice: "原型｜示範資料，非正式網站",
  singleBrowser: "本原型的資料只存在這個瀏覽器，換瀏覽器或裝置看不到。",
  identityLabel: "示範身分",
  simTimeLabel: "模擬時間",
  simTimeDefaultSuffix: "（預設）",
  /** 非預設模擬時間時固定顯示（G-08） */
  simTimeActivePrefix: "目前為模擬時間：",
} as const;

export const identityNames: Record<ProtoIdentity, string> = {
  guest: "訪客",
  m_wang: "王淑芬（示範）",
  m_chen: "陳柏宇（示範）",
  m_chang: "張雅婷（示範）",
  m_new: "新註冊（示範）",
  admin: "示範管理員",
};

export const themeToggle = {
  /** 固定標籤＋aria-pressed（設計計畫 §8.11，CR M-13） */
  label: "淺色模式",
} as const;

export const skipLink = "跳到主要內容";

export const instructorPlaceholders = {
  A: "講師 A",
  B: "講師 B",
} as const;

export const instructorModeLabels = {
  anonymous: "匿名（預設，anonymous）",
  owner: "業主本人署名（owner）",
} as const;

/** 缺少業主內容的欄位統一標記（工作計畫 §7.2） */
export const PLACEHOLDER_TEXT = "佔位，待業主提供";

export const courseCopy = {
  demoBannerTitle: "示範課程頁",
  demoBannerBody: "這是原型的示範頁面：課程名稱、單元、價格與講師全部是示意內容，不是正式開課資訊，也不會真的收款。",
  buy: "立即購買",
  paymentNotice: "建立訂單後請在 7 天內轉帳並回報；管理員核對無誤才會開通，逾期未回報，訂單會自動失效，不會收費。",
  steps: [
    { title: "建立訂單", detail: "確認課程與金額" },
    { title: "7 天內轉帳", detail: "收款帳號在訂單頁" },
    { title: "回報轉帳", detail: "填寫轉出帳號後五碼" },
    { title: "核款後開通", detail: "管理員確認後開始計時" },
  ],
} as const;

/** 階段 A 留空；正式上線前必須提供經審定的本文與版本。 */
export const TERMS_VERSION = "placeholder";
export const checkoutCopy = {
  title: "確認購買",
  demoNotice: "示範頁面：不會真的建立訂單，也不會收款。",
  buyerTitle: "購買人",
  buyerName: "姓名",
  buyerEmail: "通知信箱",
  guestHint: "建立訂單時需要先登入；登入後會帶入您的姓名與通知信箱。",
  guestDemoHint: "階段 A 原型尚未啟用登入，仍可建立示範訂單。",
  login: "登入",
  phoneLabel: "手機號碼",
  phoneHint: "目前只接受台灣手機號碼（09 開頭共 10 碼）；用於訂單聯絡，不會用於行銷。",
  phonePlaceholder: "0912-345-678",
  phoneEmpty: "請填寫手機號碼。",
  phoneFormat: "手機號碼格式不正確。目前只接受台灣手機號碼，請輸入 09 開頭的 10 碼（例：0912-345-678）。",
  invoiceToggle: "需要統一發票（統編）嗎？",
  invoiceHint: "需要開立統編發票再填寫；核款後由我們人工開立。",
  taxIdLabel: "統一編號（8 位數字）",
  invoiceTitleLabel: "發票抬頭",
  taxIdError: "統一編號須為 8 位數字。",
  invoiceTitleError: "填寫統一編號時，請一併填寫發票抬頭。",
  termsLabel: "我已閱讀並同意下列條款",
  termsTitle: "條款",
  termsBody: null as string | null,
  termsPlaceholder: "條款內容尚未提供。",
  termsError: "請先勾選同意條款，才能建立訂單。",
  errorSummary: (count: number) => `有 ${count} 個欄位需要修正`,
  productUnavailable: "找不到可購買的課程，請回到課程列表。",
  summaryTitle: "訂單明細",
  total: "合計",
  submit: "建立訂單",
  pending: "處理中…",
  back: "先不購買，回到課程",
  faq: "付款常見問題",
  paymentNotice: courseCopy.paymentNotice,
  refundNote: "開通影片觀看權限後，原則上不提供自願性退款。尚未開通的訂單、系統錯誤或重複轉帳等情形，請與我們聯絡，我們會依實際情況處理。（此為示意文字，正式條款待專業審定。）",
} as const;

export const formatCopy = {
  permanent: '永久', expired: '已到期',
  viewUntil: (date: string) => `可觀看至 ${date}（台北時間）`,
  days: (days: number) => `${days} 天`,
} as const;

export const uiCopy = { retry:'重試', contact:'聯絡信箱：［聯絡信箱佔位］', newWindow:'（另開視窗）', close:'關閉', more:'更多' } as const;

export const showcaseCopy = {
 title:'基礎元件展示',intro:'原型專用：以鍵盤或頁首主題切換檢視各元件狀態。',navigation:'元件分類',forms:'表單元件',interactive:'互動元件',buttons:'按鈕與連結',disabled:'停用',loading:'處理中',fullWidth:'全寬按鈕',back:'回示範工具',external:'外部連結範例',sample:'示意內容',field:'文字欄位',area:'多行文字',hint:'這是元件示範說明。',error:'請檢查輸入內容。',select:'選擇欄位',date:'日期欄位',checkbox:'勾選範例',radio:'單選範例',first:'第一項',second:'第二項',third:'第三項',segmented:'分段選擇',dialog:'示範對話框',drawer:'示範抽屜',openDialog:'開啟對話框',openDrawer:'開啟抽屜',tabs:'頁內分頁',toast:'已完成示範操作',showToast:'顯示通知',feedback:'狀態與回饋',accordion:'展開詳細說明',expanded:'已展開',empty:'目前沒有資料',retry:'已重試',progress:'完成進度',subheading:'第三層標題',
} as const;

export const demoApprovalCopy = {
 subject: (title:string) => `【已開通】${SITE_NAME_DEMO}｜${title} 可以開始觀看了`,
 body: '管理員已核准這筆示範訂單。',
 cta: '開始學習',
};

export const demoPanelCopy = {
 title:'示範面板', state:'目前狀態', identity:'示範身分', time:'目前模擬時間', instructor:'講師顯示模式',
 switchIdentity:'切換身分', apply:'套用', data:'示範資料', reset:'重設示範資料', confirmReset:'確認重設示範資料',
 resetDescription:'將清除本瀏覽器的示範資料、身分、模擬時間與主持人解鎖，並保留主題偏好。',
 resetConfirm:'確認重設', resetDone:'已重設示範資料', home:'回首頁',
 approve:'模擬管理員已核准', approved:'已模擬核准，課程已開通。', noPending:'沒有待核准的訂單', mailbox:'到模擬收件匣查看',
 host:'主持人解鎖', code:'主持人代碼', unlock:'解鎖', warning:'原型專用，不是安全機制',
 incorrect:'主持人代碼不正確。', unconfigured:'本環境未設定主持人代碼', unavailable:'本環境未開放主持人解鎖。',
};

export const mailboxCopy = {
 title:'模擬收件匣', notice:'模擬收件匣：原型專用，不會寄出任何真實信件。',
 empty:'目前沒有模擬信件', emptyHint:'模擬管理員核准訂單後，開通信會出現在這裡。',
 recipient:'收件人', sender:'寄件人', loading:'載入模擬信件中。',
};
