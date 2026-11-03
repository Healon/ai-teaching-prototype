import 'server-only';
import type { ProtoIdentity } from '@/lib/data/types';
export const DEMO_PASSWORD = "demo-pass-2026";
export const FIXED_AUTH_ACCOUNTS: Readonly<Record<string, ProtoIdentity>> = {
 'wang.shufen@example.com':'m_wang', 'chen.boyu@example.com':'m_chen',
 'chang.demo@example.com':'m_chang', 'admin@example.com':'admin',
};
