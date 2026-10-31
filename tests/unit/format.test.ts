import { describe, expect, it } from 'vitest';
import { formatTaipeiDate, formatTaipeiDateTime, formatDeadline, formatExpiry, formatDurationDays, formatShortCode, isValidShortCode } from '@/lib/format';
describe('PM1 formats', () => {
  it('formats midnight with h23 and UTC crossing Taipei midnight', () => {
    expect(formatTaipeiDateTime('2026-10-09T16:05:00Z')).toBe('2026/10/10（六）00:05');
    expect(formatTaipeiDate('2026-10-09T16:30:00Z')).toBe('2026/10/10（六）');
  });
  it.each(['日','一','二','三','四','五','六'])('weekday %s', (day) => {
    const index = ['日','一','二','三','四','五','六'].indexOf(day);
    expect(formatTaipeiDate(`2026-10-${String(11 + index).padStart(2, '0')}T00:00:00+08:00`)).toContain(`（${day}）`);
  });
  it('formats deadline to seconds across year', () => {
    expect(formatDeadline('2026-12-31T23:59:59+08:00')).toBe('2026/12/31（四）23:59:59');
    expect(formatTaipeiDate('2026-12-31T16:00:00Z')).toBe('2027/01/01（五）');
  });
  it('formats three expiry cases and durations', () => {
    expect(formatExpiry({endsAt:'2027-01-08T14:35:00+08:00',now:'2026-10-10T00:00:00Z'})).toBe('可觀看至 2027/01/08（五）14:35（台北時間）');
    expect(formatExpiry({endsAt:null,now:'2026-10-10T00:00:00Z'})).toBe('永久');
    expect(formatExpiry({endsAt:'2026-10-10T00:00:00Z',now:'2026-10-10T00:00:00Z'})).toBe('已到期');
    expect(formatDurationDays(90)).toBe('90 天');
    expect(formatDurationDays(null)).toBe('永久');
  });
  it.each([['K7Q2M9',true],['k7q2m9',true],['O7Q2M9',false],['07Q2M9',false],['I7Q2M9',false],['L7Q2M9',false],['U7Q2M9',false],['K7Q2M',false]])('validates %s', (code, valid) => {
    expect(isValidShortCode(code)).toBe(valid);
  });
  it('normalizes short code', () => expect(formatShortCode('k7q2m9')).toBe('#K7Q2M9'));
});
