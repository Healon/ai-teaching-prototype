/** 原型主持人旗標，不是正式安全機制。非法或未設定值採 locked。 */
export function parseHostMode(raw?:string):'open'|'locked'|'off' {
 const value=raw?.trim().toLowerCase();
 return value==='open'||value==='off'?value:'locked';
}
export function hostPanelAvailable(mode:ReturnType<typeof parseHostMode>,cookie?:string):boolean {
 return mode==='open'||(mode==='locked'&&cookie==='unlocked');
}
