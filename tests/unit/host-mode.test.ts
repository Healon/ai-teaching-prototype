import {it,expect} from 'vitest';
import {parseHostMode,hostPanelAvailable} from '@/lib/host-mode';
it.each([[undefined,'locked'],['OPEN','open'],[' off ','off'],['Locked','locked'],['invalid','locked']])('host mode %s', (raw,expected)=>{expect(parseHostMode(raw)).toBe(expected);});
it('only open or unlocked locked mode allows the panel',()=>{expect(hostPanelAvailable('open')).toBe(true);expect(hostPanelAvailable('locked')).toBe(false);expect(hostPanelAvailable('locked','unlocked')).toBe(true);expect(hostPanelAvailable('off','unlocked')).toBe(false);});
