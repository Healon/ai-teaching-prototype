// 主辦單位（示範值；正式字串由部署設定帶入，不寫進 repo）。業主 2026-11-05 O5。
import { COMPANY_NAME_DEMO, CONTACT_EMAIL_DEMO } from "@/lib/copy";
import type { OrganizerInfoDTO } from "@/lib/data/types";

export const demoOrganizerInfo: OrganizerInfoDTO = {
  name: COMPANY_NAME_DEMO,
  contactEmail: CONTACT_EMAIL_DEMO,
  address: null,
  serviceHours: null,
};
