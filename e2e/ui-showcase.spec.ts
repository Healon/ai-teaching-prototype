import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { setCookies } from './helpers/session';

for (const theme of ['dark','light']) {
 test(`展示頁 ${theme}：各互動狀態 axe`,async({page,context,baseURL})=>{
  await setCookies(context,baseURL!,{proto_theme:theme});
  await page.goto('/dev/components');
  const audit=async()=>{const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();expect(result.violations.filter(v=>v.impact==='serious'||v.impact==='critical').map(v=>`${v.id}: ${v.nodes.map(n=>n.target.join(' ')).join(', ')}`)).toEqual([]);};
  await audit();
  for(const name of ['開啟對話框','開啟抽屜']){await page.getByRole('button',{name,exact:true}).click();await expect(page.getByRole('dialog')).toBeVisible();await audit();await page.keyboard.press('Escape');}
  await page.getByRole('button',{name:'更多',exact:true}).click();await expect(page.getByRole('menu')).toBeVisible();await audit();await page.keyboard.press('Escape');
  await page.getByRole('button',{name:'顯示通知'}).click();await expect(page.getByTestId('showcase-result')).toHaveText('已完成示範操作');await audit();
 });
}

test('展示頁鍵盤：焦點鎖定、回復、分頁與選單',async({page})=>{
 await page.goto('/dev/components');
 const trigger=page.getByRole('button',{name:'開啟對話框',exact:true});
 await trigger.focus();await page.keyboard.press('Enter');
 const dialog=page.getByRole('dialog');await expect(dialog).toBeVisible();
 for(let i=0;i<8;i++){await page.keyboard.press('Tab');expect(await dialog.evaluate(el=>el.contains(document.activeElement))).toBe(true);}
 await page.keyboard.press('Tab');
 const focus=await page.locator(':focus').evaluate(el=>({width:getComputedStyle(el).outlineWidth,offset:getComputedStyle(el).outlineOffset}));
 expect(focus).toEqual({width:'3px',offset:'2px'});
 await page.keyboard.press('Escape');await expect(trigger).toBeFocused();
 const tabs=page.getByRole('tab');await tabs.nth(0).focus();
 for(const [key,index] of [['ArrowRight',1],['End',2],['Home',0],['ArrowLeft',2]] as const){await page.keyboard.press(key);await expect(tabs.nth(index)).toHaveAttribute('aria-selected','true');}
 const menu=page.getByRole('button',{name:'更多',exact:true});await menu.focus();await page.keyboard.press('Enter');await expect(page.getByRole('menu')).toBeVisible();await expect(page.getByRole('menuitem',{name:'第一項',exact:true})).toBeFocused();await page.keyboard.press('ArrowDown');await expect(page.getByRole('menuitem',{name:'第二項',exact:true})).toBeFocused();await page.keyboard.press('Enter');await expect(page.getByRole('menu')).toHaveCount(0);await expect(menu).toBeFocused();await expect(page.getByTestId('showcase-result')).toHaveText('第二項');
 await page.keyboard.press('ArrowDown');await expect(page.getByRole('menu')).toBeVisible();await page.keyboard.press('Escape');await expect(menu).toBeFocused();
});

test('淺色面板與 Dialog 使用藍焦點環及 2px offset',async({page,context,baseURL})=>{
 await setCookies(context,baseURL!,{proto_theme:'light',proto_host:'unlocked'});
 await page.goto('/dev/components');
 for(const name of ['開啟對話框','示範面板']) {
  await page.getByRole('button',{name,exact:true}).click();
  const dialog=page.getByRole('dialog');await expect(dialog).toBeVisible();
  const button=dialog.getByRole('button').first();await button.focus();await page.keyboard.press('Tab');await button.focus();
  await expect.poll(()=>button.evaluate(el=>getComputedStyle(el).outlineColor)).toBe('rgb(26, 77, 179)');
  await expect(button).toHaveCSS('outline-width','3px');await expect(button).toHaveCSS('outline-offset','2px');
  await expect(page.locator('[data-state="open"].bg-overlay')).toHaveCSS('background-color','rgba(0, 0, 0, 0.78)');
  await page.keyboard.press('Escape');
 }
});
