import { expect, type BrowserContext, type Page } from '@playwright/test';
import type { NextUploadResult, ProtoIdentity } from '../../lib/data/types';
import { setIdentity } from './session';
export const UPLOAD_WAIT_MS = 15000; // 模擬上傳 0.3＋1.2 秒；平行負載時計時器可能延遲（PM3 §5.6）

export function pngFile(name = 'evidence-demo.png', size = 1200) {
  return { name, mimeType: 'image/png', buffer: Buffer.alloc(size, 1) };
}
export function gifFile() { return { name: 'anim.gif', mimeType: 'image/gif', buffer: Buffer.alloc(1200, 1) }; }
export function emptyPng() { return pngFile('empty.png', 0); }
export async function openOrder(page: Page, context: BrowserContext, baseURL: string, code = 'K7Q2M9', identity: ProtoIdentity = 'm_wang') {
  await setIdentity(context, baseURL, identity);
  await page.goto(`/orders/${code}`);
  await expect(page.getByTestId('order-live')).toHaveAttribute('data-ready', 'true');
}
export async function setNextResult(page: Page, value: NextUploadResult) {
  await page.evaluate(v => localStorage.setItem('proto:v1:demo:next-upload-result', JSON.stringify(v)), value);
}
export async function uploadPng(page: Page, file = pngFile()) {
  await page.getByTestId('report-evidence').setInputFiles(file);
  await expect(page.getByTestId('evidence-field')).toHaveAttribute('data-state', 'uploaded', { timeout: UPLOAD_WAIT_MS });
}
export async function fillValid(page: Page) {
  await uploadPng(page);
  await page.getByTestId('report-paid-on').fill('2026-10-10');
  await page.getByTestId('report-amount').fill('2400');
  await page.getByLabel('您轉出帳號的後五碼').fill('54321');
  await page.getByTestId('report-ack').check();
}
export async function submitByKeyboard(page: Page) {
  await page.getByTestId('report-submit').focus();
  await page.keyboard.press('Enter');
}
export async function mainText(page: Page) { return page.locator('main').innerText(); }
