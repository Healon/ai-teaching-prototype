// 收款資訊（示範值，全部為假資料；不是任何真實帳戶）。帳號只在建立訂單後的訂單頁顯示（OD-14）。
import type { PaymentInfoDTO } from "@/lib/data/types";

export const demoPaymentInfo: PaymentInfoDTO = {
  bankName: "示範銀行",
  bankCode: "000",
  accountNumber: "000012345678",
  accountName: "示範有限公司",
};
