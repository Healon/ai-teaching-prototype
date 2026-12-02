import { describe, it, expect } from 'vitest';
import { createMockRepos } from '@/lib/data/mock';
import { DEFAULT_PROTO_NOW } from '@/lib/clock';
import { companyContent } from '@/fixtures/company';
import { isValidShortCode } from '@/lib/format';
const ctx = { userId: 'u_m_wang', now: DEFAULT_PROTO_NOW };
const repos = createMockRepos();
describe('PM3 order detail repo', () => {
  for (const code of ['K7Q2M9', 'k7q2m9']) it(`builds pending ${code}`, async () => {
    expect(await repos.orders.getOrderDetailByCode(ctx, code)).toMatchObject({ order: { status: 'pending_payment' }, latestSubmission: null });
  });
  for (const [code, status] of [['P4W8RT','submitted'],['H3X6CN','submitted'],['B9D2FE','needs_correction'],['T5G7VA','needs_supplement'],['M2R8KS','approved'],['Y6N3ZP','expired'],['W8J4QB','cancelled'],['C3V9XH','refund_revoked']] as const) {
    it(`resolves ${code} and bank proof`, async () => { expect(await repos.orders.getOrderDetailByCode(ctx, code)).toMatchObject({ order: { status }, restoredByBankProof: code === 'H3X6CN' }); });
    it(`valid short code ${code}`, () => { expect(isValidShortCode(code)).toBe(true); });
  }
  it('correction note and original amount', async () => { expect(await repos.orders.getOrderDetailByCode(ctx, 'B9D2FE')).toMatchObject({ memberNote: '轉帳金額與入帳不符', latestSubmission: { amount: 2040 } }); });
  it('supplement note', async () => { expect((await repos.orders.getOrderDetailByCode(ctx, 'T5G7VA'))?.memberNote).toBe('轉帳截圖看不清楚'); });
  it('unknown code', async () => { expect(await repos.orders.getOrderDetailByCode(ctx, 'ZZZZZZ')).toBeNull(); });
  it('preserves PM1 seed order count', async () => { expect((await repos.seed.get(ctx)).orders).toHaveLength(1); });
  it('主辦單位使用公司公開資料', async () => {
    expect(await repos.settings.getOrganizerInfo(ctx)).toEqual({
      name: companyContent.name,
      contactEmail: companyContent.contactEmail,
      address: companyContent.address,
      serviceHours: null,
      taxId: null,
      phone: null,
    });
  });
});
