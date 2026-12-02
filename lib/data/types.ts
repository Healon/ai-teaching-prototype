/**
 * DTO 型別（工作計畫 §4.4 型別對照表）。時間欄位一律 ISO 字串。
 * PM0 為骨架：欄位依對照表列出，業務細節於 PM2～PM5 依需要補齊。
 */

export type IsoDateTime = string;

/** 示範身分（cookie `proto_identity`，工作計畫 §7.1）。 */
export type ProtoIdentity = "guest" | "m_wang" | "m_chen" | "m_chang" | "m_new" | "admin";

export interface RequestCtx {
  userId: string | null;
  now: IsoDateTime;
  serviceSessionId?: string;
}

export type DurationDays = 30 | 60 | 90 | null;

/** 範例課程上「佔位，待業主提供」的欄位（工作計畫 §7.2；畫面逐項標示）。 */
export type PlaceholderField = "category" | "price" | "durationDays" | "cover" | "audience" | "instructorBio";

export interface CourseDTO {
  id: string;
  slug: string;
  title: string;
  /** 技計無此欄位（展示用）；與 title 合稱完整課名。 */
  subtitle: string;
  summary: string;
  descriptionMd: string;
  categoryId: string;
  price: number;
  durationDays: DurationDays;
  trailer: { videoUid: string; title: string } | null;
  /** 本機示範影片；無檔案時保留非影片占位。 */
  previewVideo: { src: `/media/${string}`; poster: `/media/${string}`; label: string } | null;
  status: "draft" | "published" | "unlisted";
  publishedAt: IsoDateTime | null;
  coverPath: string | null;
  /** 分類名稱（技計只有 categoryId；展示用）。 */
  categoryName: string;
  /** 學習重點、適合對象、單元分章、常見問題、示意警語：技計無結構化欄位（設計計畫 §14 I-40），原型以獨立展示欄位示意。 */
  highlights: string[];
  audience: string;
  chapters: CourseChapter[];
  faq: FaqItem[];
  demoNote: string;
  placeholderFields: PlaceholderField[];
  /** 技計無此欄位；repo 內只有「講師 A／B」佔位，真名由部署設定注入（§4.2）。 */
  instructors: InstructorSlot[];
}

/** 講師只以佔位槽位表示，不存任何姓名字串。 */
export type InstructorSlot = "A" | "B";

export interface CourseChapter {
  title: string;
  lessonIds: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface LessonDTO {
  id: string;
  courseId: string;
  position: number;
  title: string;
  videoUid: string | null;
  /** 示意時長（分鐘）。技計 `lessons` 無時長欄位（設計計畫 §14 I-37）；僅供原型示意。 */
  plannedMinutes: number | null;
}

export interface LessonMaterialDTO {
  lessonId: string;
  bodyMd: string;
  updatedAt: IsoDateTime;
}

export interface BundleDTO {
  id: string;
  slug: string;
  title: string;
  price: number;
  durationDays: DurationDays;
  courseIds: string[];
}

export interface MemberDTO {
  userId: string;
  displayName: string;
  email: string;
  emailConfirmedAt: IsoDateTime | null;
  phone: string | null;
}

export type OrderStatus =
  | "pending_payment"
  | "submitted"
  | "needs_correction"
  | "needs_supplement"
  | "approved"
  | "expired"
  | "cancelled"
  | "refund_revoked";

interface OrderBaseDTO {
  id: string;
  shortCode: string;
  userId: string;
  courseId: string | null;
  bundleId: string | null;
  amountDueSnapshot: number;
  durationDaysSnapshot: DurationDays;
  productTitleSnapshot: string;
  status: OrderStatus;
  createdAt: IsoDateTime;
  paymentDeadlineAt: IsoDateTime;
  approvedAt: IsoDateTime | null;
  closedAt: IsoDateTime | null;
  paymentMethod: "bank_transfer";
  termsConsentAt: IsoDateTime | null;
  termsVersion: string | null;
  taxId?: string;
  invoiceTitle?: string;
}

export interface ServiceOrderDTO extends OrderBaseDTO {
  kind: "service";
  courseId: null;
  bundleId: null;
  durationDaysSnapshot: null;
  serviceId: string;
  quoteCode: string;
  scheduleNote: string;
  buyerEmail: string;
}

export type OrderDTO = (OrderBaseDTO & { kind: "course" | "bundle" }) | ServiceOrderDTO;

export type ServiceQuoteStatus = "unused" | "used" | "expired";

export interface ServiceQuoteDTO {
  code: string;
  serviceId: string;
  amount: number;
  scheduleNote: string;
  buyerEmail: string;
  expiresAt: IsoDateTime;
  status: ServiceQuoteStatus;
  orderCode: string | null;
}

export interface OrderItemDTO {
  orderId: string;
  courseId: string;
  courseTitleSnapshot: string;
  position: number;
}

export interface PaymentSubmissionDTO {
  orderId: string;
  version: number;
  paidOn: string;
  amount: number;
  accountLast5: string;
  evidenceFileId: string | null;
  clientRequestId: string;
  submittedAt: IsoDateTime;
  supersededAt: IsoDateTime | null;
}

export interface EvidenceFileDTO {
  id: string;
  source: "member_upload" | "email_supplement" | "bank_proof";
  fileName: string;
  mime: string;
  sizeBytes: number;
  uploadStatus: "pending" | "uploaded" | "failed";
}

export interface OrderEventDTO {
  event: string;
  memberVisibleNote: string | null;
  adminNote: string | null;
  reason: string | null;
  actorId: string | null;
  at: IsoDateTime;
}

export interface GrantDTO {
  userId: string;
  courseId: string;
  sourceKind: "order" | "bundle_order" | "gift" | "extension" | "manual";
  orderId?: string;
  startsAt: IsoDateTime;
  /** null＝永久 */
  endsAt: IsoDateTime | null;
  reason?: string;
  revokedAt?: IsoDateTime;
  revokedReason?: string;
}

export interface LessonProgressDTO {
  userId: string;
  lessonId: string;
  completed: boolean;
  updatedAt: IsoDateTime;
}

export interface MockMailDTO {
  to: string;
  sender?: string;
  subject: string;
  bodyBlocks: string[];
  cta: { label: string; href: string } | null;
  eventType: string;
  at: IsoDateTime;
}

export type DenyReason = "expired" | "revoked" | "no_entitlement" | "not_logged_in" | "video_not_ready";

export interface PlaybackDecisionDTO {
  decision: "allow" | "deny";
  denyReason: DenyReason | null;
  tokenExp: IsoDateTime | null;
}

/** 收款資訊（示範值，全部為假資料；帳號只在訂單建立後才顯示，OD-14）。 */
export interface PaymentInfoDTO {
  bankName: string;
  bankCode: string;
  accountNumber: string;
  accountName: string;
}

/** 可抽換的付款描述；階段 A 設定僅提供銀行轉帳。 */
export interface PaymentMethodDTO {
  /** 結帳可用的銀行展示資訊；不得包含完整帳號。 */
  bank?: { payeeName: string; bankName: string; bankCode: string };
  id: string;
  label: string;
  checkoutSummary: string;
  steps: Array<{ title: string; detail: string }>;
  ctaLabel: string;
  afterCreate: string;
  invoiceMode: "manual_taxid";
}

/** PM1 最少 seed；只由 repo 傳給 client island。 */
export interface SeedBundle {
  version: string;
  members: MemberDTO[];
  orders: OrderDTO[];
  grants: GrantDTO[];
  progress: LessonProgressDTO[];
  mails: MockMailDTO[];
}

/** 主辦單位（業主 O5）。null 欄位畫面顯示 PlaceholderTag。 */
export interface OrganizerInfoDTO {
  name: string;
  contactEmail: string;
  address: string | null;
  serviceHours: string | null;
  taxId?: string | null;
  phone?: string | null;
}

export interface CompanyImageDTO {
  src: `/company/${string}`;
  width: number;
  height: number;
  alt: string;
}

export type TeacherSlug = "hsu" | "hsiung";

export interface TeacherDTO {
  slug: TeacherSlug;
  slot: InstructorSlot;
  name: string;
  title: string;
  summary: string;
  photo: CompanyImageDTO | null;
  sections: CompanySectionDTO[];
  serviceLink: string;
}

export type CompanyLine = string | { text: string; proofread: string };

export interface CompanySectionDTO {
  heading: string;
  lines: CompanyLine[];
  collapsed?: boolean;
}

export interface ServiceItemDTO {
  id: string;
  title: string;
  expert: { teacherSlug: TeacherSlug; title: string } | null;
  capacity: string | null;
  sections: CompanySectionDTO[];
  feeLabels: string[];
  price: null;
  images: CompanyImageDTO[];
}

export interface ServiceCategoryDTO {
  id: "stats" | "coaching" | "experts" | "ltc";
  title: string;
}

export interface StatMethodDTO {
  code: string;
  group: string;
  method: CompanyLine;
  example: string;
  price: null;
}

export interface CompanyServicesDTO {
  stats: ServiceCategoryDTO & {
    intro: string;
    methods: StatMethodDTO[];
    projectTiers: { label: string; description: CompanyLine }[];
    projectTotal: string;
    packageInquiry: CompanyLine;
  };
  coaching: ServiceCategoryDTO & {
    commonTerms: { label: string; value: string }[];
    items: ServiceItemDTO[];
  };
  experts: ServiceCategoryDTO & { items: ServiceItemDTO[] };
  ltc: ServiceCategoryDTO & { item: ServiceItemDTO; regions: string };
}

export interface CompanyContentDTO extends OrganizerInfoDTO {
  shortName: string;
  address: string;
  transit: string;
  classroomNote: string;
  registeredAddress: string;
  mapUrl: string;
  teamIntro: string;
  founderName: string;
  founderTitle: string;
  founderQuote: string;
  founderStory: [CompanyLine, CompanyLine];
  founderPhoto: { desktop: CompanyImageDTO; mobile: CompanyImageDTO };
  logo: CompanyImageDTO;
  qr: { src: string | null; target: string | null; targetLabel: string | null };
  instructorSlots: Record<InstructorSlot, TeacherSlug>;
  teachers: Record<TeacherSlug, TeacherDTO>;
  services: CompanyServicesDTO;
}

/** 訂單頁所需的伺服端資料（PM3）。 */
export interface OrderDetailDTO {
  order: OrderDTO;
  /** 該訂單 supersededAt === null 且 version 最大的提交；沒有則 null。 */
  latestSubmission: PaymentSubmissionDTO | null;
  /** latestSubmission.evidenceFileId 對應的檔案；沒有則 null。 */
  evidence: EvidenceFileDTO | null;
  /** 管理員給會員看的說明；沒有則 null。 */
  memberNote: string | null;
  /** evidence?.source === "bank_proof"。 */
  restoredByBankProof: boolean;
}

/** 示範面板「下一次上傳結果」。 */
export type NextUploadResult = "success" | "fail" | "interrupted";

/** 瀏覽器內的回報紀錄（PM3；鍵見 §4.3）。保證成功通知只依此紀錄顯示。 */
export interface ReportRecord {
  orderId: string;
  shortCode: string;
  /** 1 起算；更正送出時為前一版 +1。 */
  version: number;
  /** YYYY-MM-DD（台北日期）。 */
  paidOn: string;
  amount: number;
  accountLast5: string;
  /** 只存中繼資料，不存內容。 */
  evidence: { fileName: string; mime: string; sizeBytes: number };
  submittedAt: IsoDateTime;
  /** true＝回應中斷：下次開頁先顯示「正在確認…」，確認後改為 false。 */
  confirmPending: boolean;
}
