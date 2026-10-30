import { describe, expect, it } from 'vitest';
import { addDaysIso, isBefore, isAfter, isWithinLastHours } from '@/lib/clock';
describe('PM1 clock', () => {
  it('adds days across month and year', () => {
    expect(addDaysIso('2026-12-31T23:59:59+08:00', 1)).toBe('2027-01-01T15:59:59.000Z');
    expect(addDaysIso('2026-10-31T00:00:00Z', 1)).toBe('2026-11-01T00:00:00.000Z');
  });
  it('compares instants', () => {
    expect(isBefore('2026-01-01T00:00:00Z', '2026-01-02T00:00:00Z')).toBe(true);
    expect(isAfter('2026-01-02T00:00:00Z', '2026-01-01T00:00:00Z')).toBe(true);
  });
  it.each([
    ['2026-10-10T00:00:00Z', true],
    ['2026-10-09T23:59:59Z', false],
    ['2026-10-10T23:59:59Z', true],
    ['2026-10-11T00:00:00Z', false],
    ['2026-10-11T00:00:01Z', false],
  ])('last 24 hours at %s', (now, result) => {
    expect(isWithinLastHours(now, '2026-10-11T00:00:00Z', 24)).toBe(result);
  });
});
