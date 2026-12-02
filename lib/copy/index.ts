/**
 * 文案集中（工作計畫 §4.1 lib/copy）。狀態、錯誤、信件文案於 PM1 起陸續移入。
 * 示範站名與公司名供模擬流程使用。公司公開資料由 company repo 提供。
 */
import type { ProtoIdentity } from "@/lib/data/types";

export const SITE_NAME_DEMO = "示範課程網";
export const COMPANY_NAME_DEMO = "示範有限公司";

// 待業主核定字面：docs/handoff/jpmaker-build-b1/DRAFTS.md A 節。
export const siteCopy = {
  publicNav: [
    { href: "/courses", label: "課程" },
    { href: "/services", label: "服務項目", prefetch: false },
    { href: "/about", label: "關於我們", prefetch: false },
    { href: "/about#contact", label: "聯絡我們", prefetch: false },
  ],
  footerNote: "公司與師資資訊為真實資料；線上課程、結帳與訂單為示範流程，不收集真實個資、不收款。",
} as const;

export const prototypeBanner = {
  label: "原型",
  headline: "原型：公司與師資資訊為真實資料，線上課程為示範",
  /** G-08 的色帶文字 */
  notice: "原型｜線上課程、結帳與訂單為示範流程，不會收款",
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
  demoBannerBody: "這是原型的示範頁面：課程名稱、單元與價格是示意內容，不是正式開課資訊，也不會真的收款。",
  instructorNote: "講師姓名與經歷為真實資料；本頁課程內容為示意，不代表講師目前開設此課程。",
  buy: "立即購買",
  paymentNotice: "建立訂單後請在 7 天內轉帳並回報；管理員核對無誤才會開通，逾期未回報，訂單會自動失效，不會收費。",
  steps: [
    { title: "建立訂單", detail: "確認課程與金額" },
    { title: "7 天內轉帳", detail: "收款帳號在訂單頁" },
    { title: "回報轉帳", detail: "上傳轉帳截圖" },
    { title: "核款後開通", detail: "管理員確認後開始計時" },
  ],
} as const;

export const instructorCardCopy = { profile: "看完整介紹" } as const;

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
uploadLegend: "下一次上傳結果",
uploadSuccess: "成功（預設）",
uploadFail: "失敗",
uploadInterrupted: "回應中斷",
applyUpload: "套用上傳結果",
uploadApplied: (label: string) => `已設定：下一次上傳結果為「${label}」。`,
 branchLegend:'驗證後分支', branchA:'A：驗證後未登入（預設）', branchB:'B：驗證即登入', applyBranch:'套用分支',
 title:'示範面板', state:'目前狀態', identity:'示範身分', time:'目前模擬時間', instructor:'講師顯示模式',
 switchIdentity:'切換身分', apply:'套用', data:'示範資料', reset:'重設示範資料', confirmReset:'確認重設示範資料',
 resetDescription:'將清除本瀏覽器的示範資料、身分、模擬時間與主持人解鎖，並保留主題偏好。',
 resetConfirm:'確認重設', resetDone:'已重設示範資料', home:'回首頁',
 approve:'模擬管理員已核准', approved:'已模擬核准，課程已開通。', noPending:'沒有待核准的訂單', mailbox:'到模擬收件匣查看',
 approvedOrder: (message: string, code: string) => `${message}訂單編號：${code}。`,
 host:'主持人解鎖', code:'主持人代碼', unlock:'解鎖', warning:'原型專用，不是安全機制',
 incorrect:'主持人代碼不正確。', unconfigured:'本環境未設定主持人代碼', unavailable:'本環境未開放主持人解鎖。',
};

export const mailboxCopy = {
 title:'模擬收件匣', notice:'模擬收件匣：原型專用，不會寄出任何真實信件。',
 empty:'目前沒有模擬信件', emptyHint:'模擬管理員核准訂單後，開通信會出現在這裡。',
 recipient:'收件人', sender:'寄件人', loading:'載入模擬信件中。', contact:'聯絡信箱',
};

/** PM2 文案：PM2_plan §3.6。 */
export const authCopy = {
 common: { processing: '處理中…', showPassword: '顯示密碼', hidePassword: '隱藏密碼' },
 errors: {
  nameRequired: '請輸入姓名。', nameTooLong: '姓名請在 50 個字以內。',
  emailRequired: '請輸入電子郵件。', emailInvalid: '電子郵件格式不正確，例如 name@example.com。',
  emailDemoOnly: '這是示範網站，請使用主持人提供的 @example.com 信箱。',
  passwordRequired: '請輸入密碼。', passwordTooShort: '密碼至少需要 8 個字元。', passwordTooLong: '密碼請在 72 個字元以內。',
 },
 signup: {
  title: '建立帳號', nameLabel: '姓名（必填）', nameHint: '管理員核對轉帳時會參考，建議填寫真實姓名。',
  emailLabel: '電子郵件（必填）', passwordLabel: '密碼（必填）',
  passwordHint: '至少 8 個字元（示範規則）。這是示範網站，請隨意設一個示範用密碼，不要用真的密碼。',
  terms: '建立帳號即表示您同意服務條款與隱私權政策（內容待專業審定）。', submit: '建立帳號', toLogin: '已經有帳號？登入',
  alreadySignedIn: '您目前已登入。要註冊新帳號，請先登出這台裝置。',
 },
 checkEmail: {
  title: '請到信箱收信', lead: (_email: string) => ['請到 ', ' 收信，點信中的「完成驗證」。'] as const,
  validity: '驗證連結 24 小時內有效。', change: '信箱打錯了？重新註冊', tipsTitle: '找不到信？',
  tips: ['看看垃圾郵件與「促銷內容」分頁。', `搜尋寄件人「${SITE_NAME_DEMO}」。`, '等幾分鐘再看一次。'],
  registeredHint: '如果這個信箱已經註冊過，您不會收到驗證信，請改用［登入］或［忘記密碼］。',
  v4Note: '示範：這句文案待技術實測（V4）', mailboxHint: '示範網站不會寄出真的信，請到示範收件匣查看。',
  mailboxLink: '示範收件匣',
  registeredHintParts: ['如果這個信箱已經註冊過，您不會收到驗證信，請改用', '或', '。'] as const,
  loginLink: '登入',
  forgotLink: '忘記密碼',
 },
 resend: { button: '重寄驗證信', done: '已重寄', emailLabel: '電子郵件', message: '如果這個信箱需要驗證，我們已寄出驗證信。重寄次數有上限，超過就暫時不會再寄出〔上限說明：待 Q08 決定〕。' },
 confirm: {
  title: '完成信箱驗證', lead: '請按下方按鈕完成驗證。', submit: '完成驗證', doneTitle: '信箱已驗證完成',
  branchA: '信箱已驗證完成。請用剛才的電子郵件與密碼登入。', branchB: '信箱已驗證完成，您已登入。', back: '回到剛才的課程',
  inAppA: '如果您是從手機的 LINE 或 Gmail 打開這封信，這個畫面可能不在您平常用的瀏覽器裡。在原本的瀏覽器登入即可。',
  inAppB: '如果您是從手機的 LINE 或 Gmail 打開這封信，這個畫面可能不在您平常用的瀏覽器裡。回到原本的瀏覽器重新整理即可。',
  s6Note: '示範：驗證後登入狀態待技術實測（S6）｜', branchLabelA: '目前：分支 A（驗證後未登入）', branchLabelB: '目前：分支 B（驗證即登入）',
 },
 expired: { title: '這個連結已失效', lead: '這個連結已失效。驗證或重設連結在寄出 24 小時後失效，用過一次也會失效。', s6Note: '示範：這句文案待技術實測（S6）', resendTitle: '重新寄送驗證信' },
 login: {
  title: '登入', emailLabel: '電子郵件', passwordLabel: '密碼', submit: '登入', invalid: '電子郵件或密碼不正確。',
  unverified: '這個帳號還沒完成信箱驗證，所以還不能登入。請到信箱點「完成驗證」。', forgot: '忘記密碼？', forgotTag: '線框（W-04）', toSignup: '還沒有帳號？註冊',
  sharedDeviceHint: '在共用電腦上使用後，請記得登出這台裝置。', alreadySignedIn: '您已登入。', continue: '繼續',
 },
 header: { login: '登入', signup: '註冊' },
 signout: { button: '登出這台裝置', otherDevices: '其他裝置不受影響。', done: '已登出這台裝置' },
 checkout: { unverified: '這個帳號還沒完成信箱驗證，所以還不能購買。請到信箱點「完成驗證」。',
  backToCourse: '回到課程',
 },
 mail: { subject: `【${SITE_NAME_DEMO}】請驗證您的電子郵件`, greeting: (name: string) => `${name} 您好：`, body: '請按下方按鈕完成信箱驗證。', validity: '這個連結 24 小時內有效，用過一次就會失效。', ignore: '如果您沒有註冊，請忽略這封信。', cta: '完成驗證' },
} as const;

/** 示範訂單流程使用的聯絡信箱。 */
export const CONTACT_EMAIL_DEMO = "contact.demo@example.com";

export const transferCopy = {
  verify: (name: string) => `轉帳前請核對戶名是『${name}』、銀行代碼與帳號。`,
  fraudNotice: (email: string) => `收款帳號只會出現在本網站的訂單頁。我們不會用電話、LINE 或簡訊要求您更改匯款帳號，也不會要求操作 ATM 解除分期。若收到和本網站不同的帳號，請先寄信到 ${email} 確認。`,
} as const;

export const orderCopy = {
  demoNotice: "示範頁面：轉帳資訊都是假資料，請勿真的轉帳。回報的資料只存在這個瀏覽器。",
  loading: "正在讀取訂單狀態…",
  confirming: "正在確認您剛才送出的資料…",
  copied: "已複製",
  copyFailed: "無法自動複製，請長按或手動選取文字。",
  rebuy: "重新購買",
  supplementSubject: (code: string) => `訂單 ${code} 補件`,
  status: {
    pending: { badge: "待付款", before: "請於 ", after: "（台北時間）前轉帳並回報。逾期未回報，訂單會自動失效，不會收費。" },
    submitted: { badge: "待核准", body: "已收到您的付款資料，等待管理員核對。核款後會寄信通知您。" },
    bankProof: { badge: "待核准", body: "我們依銀行紀錄確認您在期限內已轉帳，這筆訂單已恢復為待核准。您不需要再提交資料，核款後會寄信通知您。" },
    correction: { badge: "需更正資料", lead: "管理員核對後，需要您更正付款資料：", body: "請確認下方資料後重新送出。截圖已收到，不需要重新上傳。" },
    supplement: {
      badge: "需補件",
      body: (note: string, email: string, code: string) => `${note}。請將清楚的截圖寄到 ${email}，信件主旨請寫「訂單 ${code} 補件」。`,
      mailto: "用 email 寄送補件", copyEmail: "複製信箱", copyCode: "複製訂單編號",
      sentHint: "已經寄出補件？管理員收到後會更新這裡，不需要重複寄送。",
    },
    approved: { badge: "已開通", body: (expiry: string) => `已開通，${expiry}`, cta: "開始學習" },
    expired: { badge: "已失效", body: (deadline: string, email: string) => `付款期限已過（${deadline}），訂單已失效，不會產生費用。若您在期限內已經轉帳，請來信 ${email}，我們會核對銀行紀錄。` },
    cancelled: { badge: "已取消", body: (email: string) => `這筆訂單已由管理員取消。如有疑問，請來信 ${email}。` },
    revoked: { badge: "已退款／撤銷", body: "這筆訂單已退款或撤銷，相關觀看資格已移除。" },
  },
} as const;

export const reportCopy = {
  sectionTitle: "回報轉帳",
  correctionTitle: "更正付款資料",
  evidenceLabel: "轉帳截圖（必填）",
  evidenceHint: "上傳 1 個檔案：JPG、PNG、WebP 或 PDF，大小上限 10 MB。",
  evidencePrivacy: "可遮住餘額等與這筆轉帳無關的資訊，但請保留轉帳日期、金額和轉出帳號後五碼。",
  evidenceDemo: "原型：請使用主持人提供的範例圖片，不要上傳真實的轉帳截圖。檔案不會離開這台裝置。",
  evidenceChecking: "正在檢查檔案…",
  evidenceUploading: (size: string) => `正在上傳 ${size}…`,
  evidenceUploaded: (name: string, size: string) => `已上傳：${name}（${size}）`,
  evidenceRemove: "移除這個檔案",
  evidenceProblem: {
    count: "一次只能上傳 1 個檔案，請重新選擇。",
    type: "這個檔案格式不能上傳。請改選 JPG、PNG、WebP 或 PDF。",
    empty: "這個檔案是空的，請重新選擇。",
    size: (size: string) => `檔案太大（${size}）。請選 10 MB 以內的檔案，或先裁切截圖。`,
    failed: (email: string) => `截圖沒有上傳完成，請再選一次檔案。其他欄位已保留。如果一直失敗，請來信 ${email}。`,
  },
  correctionEvidenceKept: "截圖已收到，這次不需要重新上傳；請更正下方資料。",
  previousEvidence: "先前上傳的截圖",
  paidOnLabel: "轉帳日期",
  paidOnHint: "請用日期選擇器選擇您轉帳的那一天。",
  amountLabel: "轉帳金額（新台幣）",
  amountHint: (due: string) => `應付 ${due}。請填您實際轉出的金額。`,
  amountMismatch: "與應付金額不同，請確認後再送出。",
  last5Label: "您轉出帳號的後五碼",
  last5Hint: "是您付款的帳號（轉出帳號），不是上方的收款帳號。ATM 明細與網銀轉帳結果頁通常會顯示。",
  ackLabel: "我知道了：送出後，這一頁會出現綠色通知，並固定顯示在這張訂單頁；看到綠色通知才算完成報名。如果沒有看到綠色通知，代表報名尚未完成，必須重新填寫並上傳截圖。",
  submit: "送出付款資料",
  resubmit: "更正後重新送出",
  afterSubmit: "送出後由管理員人工核對，核款後會寄信通知您。",
  errors: {
    evidenceMissing: "請上傳 1 個轉帳截圖檔案。",
    evidenceUploading: "截圖還在上傳，完成後再送出。",
    paidOnMissing: "請選擇轉帳日期。",
    paidOnInvalid: "轉帳日期格式不正確，請用日期選擇器選擇。",
    paidOnFuture: "轉帳日期不能晚於今天。",
    paidOnBeforeOrder: "轉帳日期不能早於訂單建立日。",
    amountMissing: "請填寫轉帳金額。",
    amountInvalid: "轉帳金額格式不正確，請只填數字。",
    last5Missing: "請填寫您轉出帳號的後五碼。",
    last5Invalid: "請輸入 5 位數字。",
    ackMissing: "請勾選「我知道了」後再送出。",
  },
  interrupted: {
    title: "沒有收到確認回應",
    body: "網路可能中斷了，我們無法確認您的資料是否送達。請重新整理這一頁：如果出現綠色的通知，代表報名完成；如果沒有出現，代表報名尚未完成，請重新填寫並上傳截圖。",
    reload: "重新整理這一頁",
  },
  saveFailed: (email: string) => `這台裝置無法記錄這次的回報（可能是私密瀏覽模式或儲存空間已滿），所以報名尚未完成。請改用一般瀏覽模式後重新填寫；如果一直失敗，請來信 ${email}。`,
  success: {
    title: "已收到您的付款截圖與轉帳資料",
    body: (code: string) => `報名手續已完成：訂單 ${code} 已進入「待核准」，管理員核對入帳後會寄信通知您開通。`,
    keep: "這則綠色通知會固定顯示在這張訂單頁。日後回來查看，只要看到這則通知，就代表您的付款資料已送達。",
    confirmed: "您剛才的資料已送達，不需要重新上傳。",
  },
  summary: { paidOn: "轉帳日期", amount: "轉帳金額", last5: "轉出帳號後五碼", file: "截圖檔案", at: "送出時間" },
} as const;

export const organizerCopy = {
  title: "主辦單位",
  name: "名稱", email: "聯絡信箱", address: "上課地點", hours: "客服時間",
  taxId: "統編", phone: "電話",
  note: "主辦單位資訊為真實資料；本站線上課程購買為示範流程，不收款。",
} as const;

export const invoiceInfoCopy = {
  title: "電子發票",
  how: "核款後由主辦單位人工開立電子發票，並寄到您的通知信箱。",
  personal: "這筆訂單沒有填寫統編，將開立個人電子發票。",
  company: (taxId: string, title: string) => `公司發票：統編 ${taxId}，抬頭「${title}」。`,
  change: (email: string) => `核款前如需更改發票資料，請來信 ${email}。`,
  carrier: "電子發票載具與捐贈碼：原型暫不提供選項。",
} as const;
