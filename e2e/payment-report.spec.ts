import { test, expect } from '@playwright/test';
import { setCookies } from './helpers/session';
import { emptyPng, fillValid, gifFile, mainText, openOrder, pngFile, setNextResult, submitByKeyboard, uploadPng, UPLOAD_WAIT_MS } from './helpers/report';

test('E-P3U-01 空送出依欄位順序列錯誤並聚焦摘要', async ({ page, context, baseURL }) => {
  await openOrder(page, context, baseURL!);
  await submitByKeyboard(page);
  const errors = page.getByTestId('report-errors');
  await expect(errors).toBeFocused();
  await expect(errors.locator('li')).toHaveText([
    '請上傳 1 個轉帳截圖檔案。', '請選擇轉帳日期。', '請填寫轉帳金額。',
    '請填寫您轉出帳號的後五碼。', '請勾選「我知道了」後再送出。',
  ]);
  await errors.getByRole('link').first().click();
  await expect(page.locator('#report-evidence')).toBeFocused();
  await expect(page.getByTestId('report-submit')).not.toHaveAttribute('disabled');
});

test('E-P3U-02 單檔格式、空檔、10 MB 邊界、取代與移除', async ({ page, context, baseURL }) => {
  await openOrder(page, context, baseURL!);
  const input = page.getByTestId('report-evidence');
  await input.setInputFiles(gifFile());
  await expect(page.getByTestId('evidence-error')).toHaveText('這個檔案格式不能上傳。請改選 JPG、PNG、WebP 或 PDF。', { timeout: UPLOAD_WAIT_MS });
  await input.setInputFiles(emptyPng());
  await expect(page.getByTestId('evidence-error')).toHaveText('這個檔案是空的，請重新選擇。', { timeout: UPLOAD_WAIT_MS });
  await input.setInputFiles(pngFile('big.png', 10485761));
  await expect(page.getByTestId('evidence-error')).toContainText('10.0 MB', { timeout: UPLOAD_WAIT_MS });
  await uploadPng(page, pngFile('limit.png', 10485760));
  await expect(page.getByTestId('evidence-status')).toContainText('limit.png');
  await uploadPng(page, pngFile('second.png'));
  await expect(page.getByTestId('evidence-status')).toContainText('second.png');
  await expect(page.getByTestId('evidence-status')).not.toContainText('limit.png');
  await page.getByTestId('evidence-remove').click();
  await expect(page.getByTestId('evidence-field')).toHaveAttribute('data-state', 'none');
  await expect(input).not.toHaveAttribute('multiple');
  await expect(input).toHaveAttribute('accept', 'image/jpeg,image/png,image/webp,application/pdf');
});

test('E-P3U-03 上傳中送出可聚焦並顯示上傳中錯誤', async ({ page, context, baseURL }) => {
  await openOrder(page, context, baseURL!);
  await page.getByTestId('report-evidence').setInputFiles(pngFile());
  await expect(page.getByTestId('report-submit')).toHaveAttribute('aria-disabled', 'true');
  await submitByKeyboard(page);
  await expect(page.getByTestId('report-errors')).toContainText('截圖還在上傳，完成後再送出。');
  await expect(page.getByTestId('evidence-field')).toHaveAttribute('data-state', 'uploaded', { timeout: UPLOAD_WAIT_MS });
  await expect(page.getByTestId('report-submit')).not.toHaveAttribute('aria-disabled');
  await expect(page.getByTestId('report-submit')).not.toHaveAttribute('disabled');
});

test('E-P3U-04 通知常駐、摘要、焦點、草稿清除與同源請求', async ({ page, context, baseURL }) => {
  const requests: string[] = [];
  page.on('request', request => requests.push(request.url()));
  await openOrder(page, context, baseURL!);
  await fillValid(page);
  await page.getByTestId('report-amount').fill('2000');
  await expect(page.getByTestId('amount-mismatch')).toBeVisible();
  await page.getByTestId('report-amount').fill('2400');
  await expect(page.getByTestId('amount-mismatch')).toHaveCount(0);
  await submitByKeyboard(page);
  await expect(page.getByTestId('report-success')).toBeVisible();
  await expect(page.locator('#report-success-title')).toBeFocused();
  for (const text of ['2026/10/10（六）', 'NT$ 2,400', '54321', 'evidence-demo.png']) {
    await expect(page.getByTestId('report-summary')).toContainText(text);
  }
  await expect(page.getByTestId('report-form')).toHaveCount(0);
  await expect(page.getByTestId('order-status')).toHaveAttribute('data-view', 'submitted');
  expect(await mainText(page)).not.toMatch(/已付款|已核准/);
  await page.reload();
  await expect(page.getByTestId('report-success')).toBeVisible();
  await expect(page.getByTestId('report-confirmed')).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem('proto:v1:m_wang:report:demo-K7Q2M9'))).not.toBeNull();
  expect(await page.evaluate(() => localStorage.getItem('proto:v1:m_wang:draft:report:demo-K7Q2M9'))).toBeNull();
  expect(requests.filter(url => !url.startsWith(baseURL!))).toEqual([]);
});

test('E-P3U-05 失敗保留欄位與勾選、沒有通知、重選可重送', async ({ page, context, baseURL }) => {
  await openOrder(page, context, baseURL!);
  await setNextResult(page, 'fail');
  await fillValid(page);
  await submitByKeyboard(page);
  await expect(page.getByTestId('evidence-error')).toContainText('截圖沒有上傳完成');
  await expect(page.getByTestId('evidence-error')).toContainText('contact.demo@example.com');
  await expect(page.locator('#report-evidence')).toBeFocused();
  expect(await mainText(page)).not.toMatch(/成功|已送出|已付款|已核准|已收到您的付款截圖/);
  await expect(page.getByTestId('report-paid-on')).toHaveValue('2026-10-10');
  await expect(page.getByTestId('report-amount')).toHaveValue('2400');
  await expect(page.getByTestId('report-last5')).toHaveValue('54321');
  await expect(page.getByTestId('report-ack')).toBeChecked();
  await expect(page.getByTestId('report-success')).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem('proto:v1:m_wang:report:demo-K7Q2M9'))).toBeNull();
  expect(await page.evaluate(() => localStorage.getItem('proto:v1:demo:next-upload-result'))).toBeNull();
  await uploadPng(page);
  await submitByKeyboard(page);
  await expect(page.getByTestId('report-success')).toBeVisible();
});

test('E-P3U-06 回應中斷重送不重複，重整確認後通知常駐', async ({ page, context, baseURL }) => {
  await openOrder(page, context, baseURL!);
  await setNextResult(page, 'interrupted');
  await fillValid(page);
  await submitByKeyboard(page);
  await expect(page.getByTestId('report-interrupted')).toBeVisible();
  await expect(page.getByTestId('report-interrupted')).toBeFocused();
  await expect(page.getByTestId('report-interrupted').getByTestId('report-reload')).toBeVisible();
  await expect(page.getByTestId('report-success')).toHaveCount(0);
  expect(await mainText(page)).not.toMatch(/成功|已送出|已付款|已核准|已收到您的付款截圖/);
  await submitByKeyboard(page);
  await expect(page.getByTestId('report-interrupted')).toHaveCount(1);
  await expect(page.getByTestId('report-success')).toHaveCount(0);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('proto:v1:m_wang:report:demo-K7Q2M9')!).version)).toBe(1);
  await page.getByTestId('report-reload').click();
  await expect(page.getByTestId('order-confirming')).toBeVisible();
  await expect(page.getByTestId('report-success')).toBeVisible();
  await expect(page.getByTestId('report-confirmed')).toContainText('不需要重新上傳');
  await page.reload();
  await expect(page.getByTestId('report-success')).toBeVisible();
  await expect(page.getByTestId('report-confirmed')).toHaveCount(0);
});

test('E-P3U-07(a) 我知道了必勾', async ({ page, context, baseURL }) => {
  await openOrder(page, context, baseURL!);
  await fillValid(page);
  await page.getByTestId('report-ack').uncheck();
  await submitByKeyboard(page);
  await expect(page.getByTestId('report-errors').locator('li')).toHaveText(['請勾選「我知道了」後再送出。']);
  await expect(page.getByTestId('report-ack-error')).toBeVisible();
});

test('E-P3U-07(b) 無法記錄時沒有完成通知', async ({ page, context, baseURL }) => {
  await page.addInitScript(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key.includes(':report:') && !key.includes(':draft:')) throw new Error('PM3 storage unavailable');
      original.call(this, key, value);
    };
  });
  await openOrder(page, context, baseURL!);
  await fillValid(page);
  await submitByKeyboard(page);
  await expect(page.getByTestId('report-save-failed')).toBeVisible();
  await expect(page.getByTestId('report-success')).toHaveCount(0);
  expect(await mainText(page)).not.toMatch(/成功|已送出|已付款|已核准|已收到您的付款截圖/);
});

test('E-P3U-08 草稿只回填三欄、不回填截圖與勾選', async ({ page, context, baseURL }) => {
  await openOrder(page, context, baseURL!);
  await page.getByTestId('report-paid-on').fill('2026-10-10');
  await page.getByTestId('report-amount').fill('2400');
  await page.getByTestId('report-last5').fill('54321');
  await page.reload();
  await expect(page.getByTestId('report-paid-on')).toHaveValue('2026-10-10');
  await expect(page.getByTestId('report-amount')).toHaveValue('2400');
  await expect(page.getByTestId('report-last5')).toHaveValue('54321');
  await expect(page.getByTestId('report-ack')).not.toBeChecked();
  await expect(page.getByTestId('evidence-field')).toHaveAttribute('data-state', 'none');
});

test.describe('E-P3U-09 複製鈕', () => {
  test.use({ permissions: ['clipboard-read', 'clipboard-write'] });
  test('四欄複製值、剪貼簿與播報', async ({ page, context, baseURL }) => {
    await openOrder(page, context, baseURL!);
    for (const [id, value] of [['copy-bank-code', '000'], ['copy-account', '000012345678'], ['copy-account-name', '示範有限公司'], ['copy-amount', '2400']]) {
      await expect(page.getByTestId(id!)).toHaveAttribute('data-copy-value', value!);
    }
    await page.getByTestId('copy-account').click();
    await expect(page.getByTestId('copy-account-status')).toHaveText('已複製');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('000012345678');
    await page.getByTestId('copy-amount').click();
    await expect(page.getByTestId('copy-amount-status')).toHaveText('已複製');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('2400');
  });
});

test('E-P3U-10 面板結果用一次、同頁送出後重開可核准', async ({ page, context, baseURL }) => {
  await setCookies(context, baseURL!, { proto_host: 'unlocked', proto_identity: 'm_wang' });
  await openOrder(page, context, baseURL!);
  await expect(page.getByTestId('demo-panel')).toHaveAttribute('data-ready', 'true');
  const trigger = page.getByRole('button', { name: '示範面板', exact: true });
  await trigger.click();
  const approve = page.getByRole('button', { name: '模擬管理員已核准', exact: true });
  await expect(approve).toBeDisabled();
  await page.getByRole('radio', { name: '失敗', exact: true }).check();
  await page.getByRole('button', { name: '套用上傳結果', exact: true }).click();
  await expect(page.getByTestId('demo-upload-result-status')).toContainText('失敗');
  expect(await page.evaluate(() => localStorage.getItem('proto:v1:demo:next-upload-result'))).toBe('"fail"');
  await page.getByRole('button', { name: '關閉', exact: true }).click();
  await fillValid(page);
  await submitByKeyboard(page);
  await expect(page.getByTestId('evidence-error')).toContainText('截圖沒有上傳完成');
  await uploadPng(page);
  await submitByKeyboard(page);
  await expect(page.getByTestId('report-success')).toBeVisible();
  await trigger.click();
  await expect(approve).toBeEnabled();
  await approve.click();
  await expect(page.getByRole('dialog').getByRole('status')).toHaveText('已模擬核准，課程已開通。訂單編號：K7Q2M9。');
  await page.reload();
  await expect(page.getByTestId('order-status')).toHaveAttribute('data-view', 'approved');
  await expect(page.getByTestId('order-status')).toContainText('可觀看至');
});
