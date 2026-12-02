import AxeBuilder from '@axe-core/playwright';
import {test,expect} from '@playwright/test';
import {setCookies} from './helpers/session';

test('主持人鎖定、解鎖與拒絕未授權身分切換',async({page,request})=>{
 await page.goto('/dev');await expect(page.getByRole('button',{name:'示範面板',exact:true})).toHaveCount(0);
 expect((await request.post('/dev/identity',{form:{identity:'admin'}})).status()).toBe(403);
 expect((await request.get('/dev/reset')).status()).toBe(405);
 await page.goto('/dev/host');await page.getByLabel('主持人代碼').fill('incorrect');await page.getByRole('button',{name:'解鎖',exact:true}).click();await expect(page.getByText('主持人代碼不正確。')).toBeVisible();
 await page.getByLabel('主持人代碼').fill('e2e-demo-code');await page.getByRole('button',{name:'解鎖',exact:true}).click();await expect(page.getByRole('button',{name:'示範面板',exact:true})).toBeVisible();
});

test('鍵盤切換管理員與會員，管理區維持權限',async({page,context,baseURL})=>{
 await setCookies(context,baseURL!,{proto_host:'unlocked'});await page.goto('/dev');
 const trigger=page.getByRole('button',{name:'示範面板',exact:true});await trigger.focus();await page.keyboard.press('Enter');
 const radio=page.getByRole('radio',{name:'示範管理員',exact:true});await radio.focus();await page.keyboard.press('Space');await page.getByRole('button',{name:'套用',exact:true}).focus();await page.keyboard.press('Enter');
 await expect(page.getByTestId('banner-identity')).toHaveText('示範管理員');expect((await page.request.get('/admin')).status()).toBe(200);
 await page.getByRole('button',{name:'示範面板',exact:true}).click();await page.getByRole('radio',{name:'王淑芬（示範）',exact:true}).focus();await page.keyboard.press('Space');await page.getByRole('button',{name:'套用',exact:true}).focus();await page.keyboard.press('Enter');
 await expect(page.getByTestId('banner-identity')).toHaveText('王淑芬（示範）');expect((await page.request.get('/admin')).status()).toBe(404);
});

for(const theme of ['dark','light']) test(`面板 ${theme} axe 與核准`,async({page,context,baseURL})=>{
 await setCookies(context,baseURL!,{proto_host:'unlocked',proto_identity:'m_chang',proto_theme:theme});await page.goto('/dev');await expect(page.getByTestId('demo-panel')).toHaveAttribute('data-ready','true');
 await page.getByRole('button',{name:'示範面板',exact:true}).click();await expect(page.getByRole('dialog')).toBeVisible();
 const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();expect(result.violations.filter(v=>v.impact==='serious'||v.impact==='critical').map(v=>v.id)).toEqual([]);
 const approve=page.getByRole('button',{name:'模擬管理員已核准',exact:true});await approve.click();await expect(approve).toBeDisabled();await expect(page.getByText('沒有待核准的訂單',{exact:true})).toBeVisible();await expect(page.getByRole('dialog').getByRole('status')).toHaveText('已模擬核准，課程已開通。訂單編號：P4W8RT。');
 await page.reload();await page.getByRole('button',{name:'示範面板',exact:true}).click();await expect(approve).toBeDisabled();
});

test('二次確認重設清示範 cookie、兩種 storage，保留主題與其他資料',async({page,context,baseURL})=>{
 await setCookies(context,baseURL!,{proto_host:'unlocked',proto_identity:'m_chang',proto_theme:'light',proto_now:'2026-11-01T10:00:00+08:00'});await page.goto('/dev');await expect(page.getByTestId('demo-panel')).toHaveAttribute('data-ready','true');
 await page.evaluate(()=>{localStorage.setItem('proto:v1:prefs:theme','"light"');localStorage.setItem('outside','keep');sessionStorage.setItem('proto:v1:checkout-phone:test','123');});
 await page.getByRole('button',{name:'示範面板',exact:true}).click();await page.getByRole('button',{name:'重設示範資料',exact:true}).click();await expect(page.getByRole('dialog',{name:'確認重設示範資料',exact:true})).toBeVisible();await page.getByRole('button',{name:'確認重設',exact:true}).click();
 await expect(page.getByText('已重設示範資料',{exact:true})).toBeVisible();await expect(page.getByTestId('banner-identity')).toHaveText('訪客');await expect(page.locator('html')).toHaveAttribute('data-theme','light');
 expect((await context.cookies()).filter(c=>['proto_identity','proto_now','proto_host'].includes(c.name))).toEqual([]);
 expect(await page.evaluate(()=>({keys:Object.keys(localStorage).filter(k=>k.startsWith('proto:v1:')),theme:localStorage.getItem('proto:v1:prefs:theme'),other:localStorage.getItem('outside'),session:sessionStorage.getItem('proto:v1:checkout-phone:test')}))).toMatchObject({theme:'"light"',other:'keep',session:null});
 expect(await page.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('proto:v1:')&&!k.startsWith('proto:v1:guest:')&&k!=='proto:v1:prefs:theme'))).toEqual([]);
});

test('直接開啟重設完成頁不清資料',async({page,context,baseURL})=>{
 await setCookies(context,baseURL!,{proto_host:'unlocked',proto_identity:'m_chang'});
 await page.goto('/dev');await expect(page.getByTestId('demo-panel')).toHaveAttribute('data-ready','true');
 await page.evaluate(()=>localStorage.setItem('proto:v1:m_chang:reset-sentinel','keep'));
 await page.goto('/dev/reset/done');await page.waitForLoadState('networkidle');
 expect(await page.evaluate(()=>localStorage.getItem('proto:v1:m_chang:reset-sentinel'))).toBe('keep');
 await expect(page.getByTestId('banner-identity')).toHaveText('張雅婷（示範）');
});
