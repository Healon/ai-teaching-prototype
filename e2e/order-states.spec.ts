import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';
import { fillValid, openOrder, submitByKeyboard } from './helpers/report';
import { setCookies } from './helpers/session';

test('E-P3U-11 固定狀態、通知、開通期限、資訊區塊與 404', async ({ page, context, baseURL }) => {
  const cases = [
    ['P4W8RT', 'submitted'], ['H3X6CN', 'submitted_bank_proof'], ['M2R8KS', 'approved'],
    ['Y6N3ZP', 'expired'], ['W8J4QB', 'cancelled'], ['C3V9XH', 'refund_revoked'],
  ] as const;
  for (const [code, view] of cases) {
    await openOrder(page, context, baseURL!, code, code === 'M2R8KS' ? 'm_chen' : 'm_chang');
    await expect(page.getByTestId('order-status')).toHaveAttribute('data-view', view);
    await expect(page.getByTestId('report-form')).toHaveCount(0);
    await expect(page.getByTestId('transfer-info')).toHaveCount(0);
    await expect(page.getByTestId('invoice-info')).toBeVisible();
    await expect(page.getByTestId('organizer-info')).toBeVisible();
    if (code === 'P4W8RT') {
      await expect(page.getByTestId('report-success')).toBeVisible();
      await expect(page.getByTestId('report-summary')).toContainText('evidence-sample-1.png');
      await expect(page.getByTestId('report-summary')).toContainText('24135');
    } else if (code === 'H3X6CN') {
      await expect(page.getByTestId('report-success')).toHaveCount(0);
      await expect(page.getByTestId('report-summary')).toHaveCount(0);
    } else if (code === 'M2R8KS') {
      await expect(page.getByTestId('order-status')).toContainText('可觀看至 2027/01/08（五）14:35');
      await expect(page.getByTestId('order-start-learning')).toHaveAttribute('href', '/me');
    } else if (code === 'Y6N3ZP') {
      await expect(page.getByTestId('order-status')).toContainText('若您在期限內已經轉帳，請來信');
      await expect(page.getByTestId('order-rebuy')).toHaveAttribute('href', '/courses/academic-teaching-agent');
    } else if (code === 'W8J4QB') {
      await expect(page.getByTestId('order-status')).toContainText('contact.demo@example.com');
    } else {
      await expect(page.getByTestId('order-status')).toContainText('相關觀看資格已移除');
    }
  }
  const response = await page.goto('/orders/ZZZZZZ');
  expect(response?.status()).toBe(404);
});

test('E-P3U-12 更正保留截圖、預填、必勾與 version 2', async ({ page, context, baseURL }) => {
  await openOrder(page, context, baseURL!, 'B9D2FE', 'm_chang');
  await expect(page.getByTestId('order-status')).toHaveAttribute('data-view', 'needs_correction');
  await expect(page.getByTestId('order-member-note')).toContainText('轉帳金額與入帳不符');
  await expect(page.locator('input[type=file]')).toHaveCount(0);
  await expect(page.getByTestId('report-evidence-kept')).toBeVisible();
  await expect(page.getByTestId('report-paid-on')).toHaveValue('2026-10-08');
  await expect(page.getByTestId('report-amount')).toHaveValue('2040');
  await expect(page.getByTestId('report-last5')).toHaveValue('24680');
  await expect(page.getByTestId('amount-mismatch')).toBeVisible();
  await expect(page.getByTestId('report-paid-on')).toHaveAttribute('min', '2026-10-08');
  await submitByKeyboard(page);
  await expect(page.getByTestId('report-errors')).toContainText('請勾選「我知道了」後再送出。');
  await page.getByTestId('report-amount').fill('2400');
  await page.getByTestId('report-ack').check();
  await submitByKeyboard(page);
  await expect(page.getByTestId('report-success')).toBeVisible();
  await expect(page.getByTestId('order-status')).toHaveAttribute('data-view', 'submitted');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('proto:v1:m_chang:report:seed-B9D2FE')!).version)).toBe(2);
});

test('E-P3U-13 補件 mailto、複製值與無站內上傳', async ({ page, context, baseURL }) => {
  await openOrder(page, context, baseURL!, 'T5G7VA', 'm_chang');
  await expect(page.getByTestId('supplement-mailto')).toHaveAttribute('href', 'mailto:contact.demo@example.com?subject=' + encodeURIComponent('訂單 #T5G7VA 補件'));
  await expect(page.locator('input[type=file]')).toHaveCount(0);
  await expect(page.getByTestId('supplement-sent-hint')).toBeVisible();
  await expect(page.getByTestId('copy-contact-email')).toHaveAttribute('data-copy-value', 'contact.demo@example.com');
  await expect(page.getByTestId('copy-order-code')).toHaveAttribute('data-copy-value', '#T5G7VA');
});

for (const theme of ['dark', 'light']) {
  for (const state of ['pending', 'errors', 'success', 'correction', 'supplement', 'approved'] as const) {
    test(`E-P3U-14 ${theme} ${state} 無水平捲動、axe serious／critical 為 0`, async ({ page, context, baseURL }) => {
      await setCookies(context, baseURL!, { proto_theme: theme });
      const code = state === 'correction' ? 'B9D2FE' : state === 'supplement' ? 'T5G7VA' : state === 'approved' ? 'M2R8KS' : 'K7Q2M9';
      await openOrder(page, context, baseURL!, code, state === 'approved' ? 'm_chen' : state === 'correction' || state === 'supplement' ? 'm_chang' : 'm_wang');
      if (state === 'errors') {
        await submitByKeyboard(page);
        await expect(page.getByTestId('report-errors')).toBeVisible();
      } else if (state === 'success') {
        await fillValid(page);
        await submitByKeyboard(page);
        await expect(page.getByTestId('report-success')).toBeVisible();
      } else if (state === 'correction') {
        await expect(page.getByTestId('report-amount')).toHaveValue('2040');
      }
      const widths = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
      expect(widths.scroll).toBeLessThanOrEqual(widths.client);
      const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(result.violations.filter(v => v.impact === 'serious' || v.impact === 'critical').map(v => v.id)).toEqual([]);
    });
  }
}
