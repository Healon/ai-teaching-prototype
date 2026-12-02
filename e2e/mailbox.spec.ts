import AxeBuilder from '@axe-core/playwright';
import {test,expect} from '@playwright/test';
import {companyContent} from '../fixtures/company';
import {setCookies} from './helpers/session';

for(const theme of ['dark','light']) test(`收件匣 ${theme} 空狀態、核准信與鍵盤`,async({page,context,baseURL})=>{
 await setCookies(context,baseURL!,{proto_theme:theme,proto_host:'unlocked',proto_identity:'m_chang'});
 await page.goto('/dev/mailbox');
 await expect(page.getByText('目前沒有模擬信件',{exact:true})).toBeVisible();
 const empty=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();expect(empty.violations.filter(v=>v.impact==='serious'||v.impact==='critical').map(v=>v.id)).toEqual([]);
 await page.getByRole('button',{name:'示範面板',exact:true}).click();
 await page.getByRole('button',{name:'模擬管理員已核准',exact:true}).click();
 await page.getByRole('dialog').getByRole('link',{name:'到模擬收件匣查看'}).click();
 await expect(page.getByTestId('mock-mailbox')).toHaveAttribute('data-ready','true');
 const mail=page.getByRole('button',{name:/^【已開通】示範課程網｜/});await expect(mail).toBeVisible();await mail.focus();await page.keyboard.press('Enter');
 const content=page.getByTestId('mail-content');await expect(content).toBeVisible();await expect(content).toHaveCSS('background-color','rgb(255, 255, 255)');
 await expect(content.getByText('寄件人：示範課程網',{exact:true})).toBeVisible();
 await expect(content.locator('footer')).toHaveText(`聯絡信箱：${companyContent.contactEmail}`);
 await expect(content).not.toContainText('［聯絡信箱佔位］');
 const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();expect(result.violations.filter(v=>v.impact==='serious'||v.impact==='critical').map(v=>v.id)).toEqual([]);
 await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);await expect(mail).toBeFocused();
});
