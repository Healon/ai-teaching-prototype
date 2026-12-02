// 主辦單位取自公司公開資料。待補欄位保留 null。
import type { OrganizerInfoDTO } from "@/lib/data/types";
import { companyContent } from "../company";

export const companyOrganizerInfo: OrganizerInfoDTO = {
  name: companyContent.name,
  contactEmail: companyContent.contactEmail,
  address: companyContent.address,
  serviceHours: companyContent.serviceHours,
  taxId: companyContent.taxId,
  phone: companyContent.phone,
};
