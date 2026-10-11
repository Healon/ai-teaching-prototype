import { describe, expect, it } from "vitest";
import { DEFAULT_PROTO_NOW, isDefaultProtoNow, resolveProtoNow, taipeiDate } from "@/lib/clock";
import { formatNtd, formatTaipeiDateTime } from "@/lib/format";
import { paymentDeadlineAt } from "@/lib/rules";

describe("lib/clock", () => {
  it("uses default simulated time when cookie missing or invalid", () => {
    expect(resolveProtoNow(undefined)).toBe(DEFAULT_PROTO_NOW);
    expect(resolveProtoNow("not-a-date")).toBe(DEFAULT_PROTO_NOW);
    expect(resolveProtoNow("2026-10-16T23:59:59+08:00")).toBe("2026-10-16T23:59:59+08:00");
    expect(resolveProtoNow(encodeURIComponent("2026-10-17T00:00:00+08:00"))).toBe("2026-10-17T00:00:00+08:00");
  });
  it("detects default time regardless of offset notation", () => {
    expect(isDefaultProtoNow("2026-10-10T13:30:00Z")).toBe(true);
    expect(isDefaultProtoNow("2026-10-16T23:59:59+08:00")).toBe(false);
  });
  it("taipeiDate crosses UTC midnight correctly", () => {
    expect(taipeiDate("2026-10-09T16:30:00Z")).toBe("2026-10-10");
  });
});

describe("lib/rules", () => {
  it("payment deadline is day 7 23:59:59 Taipei (003 AC-18 boundary)", () => {
    expect(paymentDeadlineAt("2026-10-09T10:00:00+08:00")).toBe("2026-10-16T23:59:59+08:00");
    expect(paymentDeadlineAt("2026-10-09T00:05:00+08:00")).toBe("2026-10-16T23:59:59+08:00");
  });
});

describe("lib/format", () => {
  it("formats Taipei date time with weekday, h23", () => {
    expect(formatTaipeiDateTime(DEFAULT_PROTO_NOW)).toBe("2026/10/10（六）21:30");
    expect(formatTaipeiDateTime("2026-10-16T23:59:59+08:00", { withSeconds: true })).toBe("2026/10/16（五）23:59:59");
    expect(formatTaipeiDateTime("2026-10-17T00:05:00+08:00")).toBe("2026/10/17（六）00:05");
  });
  it("formats NT$", () => {
    expect(formatNtd(2400)).toBe("NT$ 2,400");
  });
});
