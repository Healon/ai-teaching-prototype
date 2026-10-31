# 原型複本：ci/contrast/contrast.py
# 來源：/workspace/design_ref/tools/contrast.py（2026-10-10）；複製日期 2026-10-11（PM0）。
# PM0 變更：
#   1. 原色組（REF／DARK／LIGHT）原封保留。
#   2. 新增 V02（設計計畫 v0.4 §8.3「v0.2 新增色組」）、HERO（淺色主題＋Hero 內焦點環，TD-2）、
#      PROTO（原型色帶等 PM0 新增組合）。
#   3. 已知不通過、以規則處理的組合標 expect_fail（藍環緊貼 CTA → 2px offset＋lint；Hero 藍環 → 改琥珀）。
#   4. 從 styles/tokens.css 解析 :root 與 [data-theme="light"] 的實際值，逐一核對表內 token 值一致，
#      並以 token 名稱計算主要組合（確保「以現有 tokens 跑通」而非只算寫死的色碼）。
#   5. --check：任何非預期的不通過、或 token 值不一致 → 結束碼 1。--out 寫出 markdown 表。
# 只用 Python 標準函式庫。
"""WCAG 2.x 對比計算。用法：python3 -I tools/contrast.py > contrast_table.md
pairs 清單即 tokens.css 中實際使用的前景／背景組合。"""
import sys

def hex2rgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def blend(fg_rgba, bg):
    """把 rgba(r,g,b,a) 疊在不透明背景上，回傳 hex。"""
    r, g, b, a = fg_rgba; R, G, B = hex2rgb(bg)
    return '#%02X%02X%02X' % tuple(round(c * a + C * (1 - a)) for c, C in ((r, R), (g, G), (b, B)))

def lum(h):
    def f(c):
        c /= 255
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = hex2rgb(h); return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)

def ratio(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True); return (la + 0.05) / (lb + 0.05)

TINT_REF = blend((227, 38, 82, .12), '#16181A')   # 參考站 plan 按鈕 active 底
HERO_GLOW = blend((227, 38, 82, .38), '#0B0C0D')  # hero radial-gradient 峰值
TINT_NEW = blend((255, 122, 150, .14), '#16181A') # 本案 --color-primary-tint（dark）

# (分類, 前景, 背景, 用途, 門檻 'text'|'large'|'ui'|'info')
REF = [
    ('ref', '#FFFFFF', '#000000', '內文白字／黑底', 'text'),
    ('ref', '#CCCCCC', '#000000', '次要文字 #CCC', 'text'),
    ('ref', '#AAAAAA', '#252729', '未選方案按鈕文字', 'text'),
    ('ref', '#888888', '#16181A', '報名人數 #888／卡片', 'text'),
    ('ref', '#878A99', '#16181A', 'text-muted／卡片', 'text'),
    ('ref', '#707070', '#000000', '「收合」按鈕文字 #707070', 'text'),
    ('ref', '#444444', '#000000', '#444 文字／黑底', 'text'),
    ('ref', '#F7F7F7', '#E32652', 'CTA「立即報名」文字', 'text'),
    ('ref', '#FFFFFF', '#E32652', '白字／主色', 'text'),
    ('ref', '#E32652', '#000000', '主色當文字／黑底', 'text'),
    ('ref', '#E32652', '#16181A', '價格 NT$ 主色文字／卡片', 'text'),
    ('ref', '#E32652', '#252729', '主色文字／輸入框底', 'text'),
    ('ref', '#FFFFFF', '#B4193C', '白字／側邊分頁 active', 'text'),
    ('ref', '#FFFFFF', TINT_REF, '方案按鈕 active（12% 主色疊卡片）', 'text'),
    ('ref', '#6B7280', '#252729', 'placeholder（估）', 'text'),
    ('ref', '#363A3E', '#16181A', '輸入框框線／卡片（非文字）', 'ui'),
    ('ref', '#363A3E', '#252729', '輸入框框線／輸入框底（非文字）', 'ui'),
]

DARK = [
    ('dark', '#FFFFFF', '#000000', '--text-strong／--bg-page', 'text'),
    ('dark', '#E8E9ED', '#000000', '--text-body／--bg-page', 'text'),
    ('dark', '#E8E9ED', '#16181A', '--text-body／--bg-surface', 'text'),
    ('dark', '#E8E9ED', '#1E2124', '--text-body／--bg-surface-2', 'text'),
    ('dark', '#A3A6B4', '#000000', '--text-muted／--bg-page', 'text'),
    ('dark', '#A3A6B4', '#16181A', '--text-muted／--bg-surface', 'text'),
    ('dark', '#A3A6B4', '#252729', '--text-muted／--bg-input', 'text'),
    ('dark', '#9EA3AD', '#252729', '--text-placeholder／--bg-input', 'text'),
    ('dark', '#FFFFFF', '#252729', '輸入文字／--bg-input', 'text'),
    ('dark', '#FFFFFF', '#C71F48', '--on-primary／--color-primary（CTA）', 'text'),
    ('dark', '#FFFFFF', '#B4193C', '--on-primary／--color-primary-hover', 'text'),
    ('dark', '#FFFFFF', '#9E1535', '--on-primary／--color-primary-active', 'text'),
    ('dark', '#FF7A96', '#000000', '--color-accent-text（價格、連結）／page', 'text'),
    ('dark', '#FF7A96', '#16181A', '--color-accent-text／surface', 'text'),
    ('dark', '#FF7A96', '#252729', '--color-accent-text／input', 'text'),
    ('dark', '#FFFFFF', TINT_NEW, '白字／--color-primary-tint（選中）', 'text'),
    ('dark', '#FF7A96', TINT_NEW, '--color-accent-text／--color-primary-tint', 'text'),
    ('dark', '#7A8089', '#16181A', '--border-input／surface（非文字）', 'ui'),
    ('dark', '#7A8089', '#252729', '--border-input／input 底（非文字）', 'ui'),
    ('dark', '#E32652', '#000000', '--color-indicator（tab 底線、左側色條）／page', 'ui'),
    ('dark', '#E32652', '#16181A', '--color-indicator／surface', 'ui'),
    ('dark', '#C71F48', '#000000', 'CTA 按鈕外形／page（非文字）', 'ui'),
    ('dark', '#C71F48', '#16181A', 'CTA 按鈕外形／surface（非文字）', 'ui'),
    ('dark', '#FFC857', '#000000', '--focus-ring／page', 'ui'),
    ('dark', '#FFC857', '#16181A', '--focus-ring／surface', 'ui'),
    ('dark', '#FFC857', '#C71F48', '--focus-ring／CTA 本體（相鄰）', 'ui'),
    ('dark', '#8CC8FF', '#10263A', 'badge info（待付款）', 'text'),
    ('dark', '#D6D8DE', '#2A2D31', 'badge neutral（待核准）', 'text'),
    ('dark', '#FFC857', '#3A2C0F', 'badge warning（需更正／需補件）', 'text'),
    ('dark', '#6EE7A0', '#0F2E1E', 'badge success（已開通）', 'text'),
    ('dark', '#A3A6B4', '#1E2124', 'badge muted（已失效／已取消）', 'text'),
    ('dark', '#FF8AA3', '#3A121C', 'badge danger（已退款／撤銷、錯誤）', 'text'),
    ('dark', '#FF8AA3', '#16181A', '--color-danger-text 錯誤訊息／surface', 'text'),
    ('dark', '#FFC857', '#16181A', '--color-warning-text／surface', 'text'),
    ('dark', '#8CC8FF', '#16181A', '--color-info-text／surface', 'text'),
    ('dark', '#6EE7A0', '#16181A', '--color-success-text／surface', 'text'),
    ('dark', '#16181A', '#FFC857', 'skip link 深字／amber 底', 'text'),
    ('dark', '#2A2D31', '#F4F4F6', '回饋卡（淺色卡）內文', 'text'),
    ('dark', '#4A4E59', '#F4F4F6', '回饋卡署名', 'text'),
    ('dark', '#FFFFFF', '#2A2D31', '回饋卡縮寫頭像', 'text'),
    ('dark', '#E8E9ED', '#252729', 'chip 文字／--bg-input', 'text'),
    ('dark', '#E8E9ED', HERO_GLOW, 'hero 內文／紅色光暈最亮處（最差情況）', 'text'),
    ('dark', '#A3A6B4', HERO_GLOW, 'hero 示範說明 muted／光暈最亮處', 'text'),
    ('dark', '#8A8E99', '#16181A', '--text-disabled／surface（豁免，仍達標）', 'text'),
    ('dark', '#8A8E99', '#252729', '--text-disabled／input（豁免，仍達標）', 'text'),
]

LIGHT = [
    ('light', '#16181A', '#FFFFFF', '--text-strong／--bg-surface', 'text'),
    ('light', '#2A2D31', '#F5F5F7', '--text-body／--bg-page', 'text'),
    ('light', '#2A2D31', '#FFFFFF', '--text-body／--bg-surface', 'text'),
    ('light', '#5A5E6B', '#F5F5F7', '--text-muted／--bg-page', 'text'),
    ('light', '#5A5E6B', '#FFFFFF', '--text-muted／--bg-surface', 'text'),
    ('light', '#666A75', '#FFFFFF', '--text-placeholder／--bg-input', 'text'),
    ('light', '#FFFFFF', '#C71F48', '--on-primary／--color-primary', 'text'),
    ('light', '#FFFFFF', '#B4193C', '--on-primary／hover', 'text'),
    ('light', '#B4193C', '#FFFFFF', '--color-accent-text／surface', 'text'),
    ('light', '#B4193C', '#F5F5F7', '--color-accent-text／page', 'text'),
    ('light', '#B4193C', '#FCE8ED', '--color-accent-text／--color-primary-tint', 'text'),
    ('light', '#7A808A', '#FFFFFF', '--border-input／surface（非文字）', 'ui'),
    ('light', '#C71F48', '#FFFFFF', '--color-indicator／surface（非文字）', 'ui'),
    ('light', '#1A4DB3', '#FFFFFF', '--focus-ring／surface', 'ui'),
    ('light', '#1A4DB3', '#F5F5F7', '--focus-ring／page', 'ui'),
    ('light', '#646873', '#FFFFFF', '--text-disabled／surface', 'text'),
    ('light', '#646873', '#F5F5F7', '--text-disabled／page', 'text'),
    ('light', '#0B4F8A', '#E6F0FA', 'badge info', 'text'),
    ('light', '#2A2D31', '#E8E9ED', 'badge neutral', 'text'),
    ('light', '#7A4B00', '#FFF2D6', 'badge warning', 'text'),
    ('light', '#1B6B3F', '#E3F4EA', 'badge success', 'text'),
    ('light', '#5A5E6B', '#EEEFF2', 'badge muted', 'text'),
    ('light', '#A3122F', '#FCE8ED', 'badge danger', 'text'),
]

TH = {'text': 4.5, 'large': 3.0, 'ui': 3.0}

def rows(pairs):
    out = []
    for cat, fg, bg, use, kind in pairs:
        r = ratio(fg, bg); ok = r >= TH[kind]
        need = '4.5（一般文字）' if kind == 'text' else '3.0（非文字／大字）'
        out.append((cat, fg, bg, use, r, need, ok))
    return out


# ---------------------------------------------------------------- PM0 擴充
import os, re

V02 = [
    ('light', '#0B4F8A', '#FFFFFF', 'info 文字／surface', 'text'),
    ('light', '#0B4F8A', '#F5F5F7', 'info 文字／page', 'text'),
    ('light', '#7A4B00', '#FFFFFF', 'warning 文字／surface', 'text'),
    ('light', '#1B6B3F', '#FFFFFF', 'success 文字、單元完成勾框／surface', 'text'),
    ('light', '#1B6B3F', '#F0F1F4', '單元完成勾框／surface-2（非文字）', 'ui'),
    ('light', '#A3122F', '#FFFFFF', '錯誤文字／surface', 'text'),
    ('light', '#A3122F', '#F5F5F7', '錯誤文字／page', 'text'),
    ('light', '#5A5E6B', '#F0F1F4', 'muted／surface-2', 'text'),
    ('light', '#2A2D31', '#F0F1F4', '內文／surface-2', 'text'),
    ('light', '#B4193C', '#F0F1F4', '紅字／surface-2', 'text'),
    ('light', '#2A2D31', '#FFF2D6', 'warning 說明框內文', 'text'),
    ('light', '#2A2D31', '#E6F0FA', 'info 說明框內文', 'text'),
    ('light', '#2A2D31', '#E3F4EA', 'success 說明框內文', 'text'),
    ('light', '#C71F48', '#F5F5F7', 'CTA 外形／page（非文字）', 'ui'),
    ('light', '#C71F48', '#E2E4E8', '進度填色／軌道（非文字）', 'ui'),
    ('light', '#7A808A', '#F5F5F7', '輸入框線／page（非文字）', 'ui'),
    ('light', '#FFFFFF', '#1A4DB3', '跳到主要內容連結（藍底白字）', 'text'),
    ('light', '#1A4DB3', '#C71F48', '焦點環緊貼 CTA（以 2px offset＋lint 處理）', 'ui', 'expect_fail'),
    ('dark', '#E32652', '#252729', '進度填色／軌道（非文字）', 'ui'),
    ('dark', '#6EE7A0', '#1E2124', '單元完成勾框／surface-2（非文字）', 'ui'),
    ('dark', '#FFC857', '#252729', '焦點環／輸入框底', 'ui'),
    ('dark', '#FF7A96', '#1E2124', '紅字／surface-2', 'text'),
    ('dark', '#A3A6B4', '#1E2124', 'muted／surface-2', 'text'),
    ('dark', '#FFC857', '#1E2124', 'warning 文字／surface-2', 'text'),
    ('dark', '#FF8AA3', '#252729', '錯誤文字／輸入框底', 'text'),
    ('dark', '#7A8089', '#000000', '輸入框線／page（非文字）', 'ui'),
    ('dark', '#E8E9ED', '#0F2E1E', 'success 說明框內文', 'text'),
    ('dark', '#E8E9ED', '#3A2C0F', 'warning 說明框內文', 'text'),
    ('dark', '#E8E9ED', '#10263A', 'info 說明框內文', 'text'),
]

HERO = [
    ('light-hero', '#1A4DB3', '#000000', 'v0.2 淺色藍環落在固定深色 Hero（改琥珀處理）', 'ui', 'expect_fail'),
    ('light-hero', '#1A4DB3', HERO_GLOW, 'v0.2 淺色藍環／Hero 紅色光暈最亮處（改琥珀處理）', 'ui', 'expect_fail'),
    ('light-hero', '#FFC857', '#000000', 'Hero 覆寫後的琥珀焦點環／#000', 'ui'),
    ('light-hero', '#FFC857', '#0B0C0D', 'Hero 覆寫後的琥珀焦點環／#0B0C0D', 'ui'),
    ('light-hero', '#FFC857', '#16181A', 'Hero 覆寫後的琥珀焦點環／#16181A', 'ui'),
    ('light-hero', '#FFC857', HERO_GLOW, 'Hero 覆寫後的琥珀焦點環／光暈最亮處', 'ui'),
]

# 以 token 名稱計算（值從 styles/tokens.css 解析）：(主題, 前景 token, 背景 token, 用途, 門檻)
TOKEN_PAIRS = [
    ('text-strong', 'bg-page', '標題／page', 'text'),
    ('text-body', 'bg-page', '內文／page', 'text'),
    ('text-body', 'bg-surface', '內文／surface', 'text'),
    ('text-body', 'bg-surface-2', '內文／surface-2', 'text'),
    ('text-muted', 'bg-page', 'muted／page', 'text'),
    ('text-muted', 'bg-surface', 'muted／surface', 'text'),
    ('text-muted', 'bg-surface-2', 'muted／surface-2', 'text'),
    ('text-placeholder', 'bg-input', 'placeholder／input', 'text'),
    ('text-disabled', 'bg-input', 'disabled／input（停用按鈕）', 'text'),
    ('on-primary', 'color-primary', 'CTA 白字', 'text'),
    ('on-primary', 'color-primary-hover', 'CTA hover 白字', 'text'),
    ('color-accent-text', 'bg-page', '紅字／page', 'text'),
    ('color-accent-text', 'bg-surface', '紅字／surface', 'text'),
    ('border-input', 'bg-surface', '輸入框線／surface（非文字）', 'ui'),
    ('color-indicator', 'bg-page', '色條／page（非文字）', 'ui'),
    ('focus-ring-color', 'bg-page', '焦點環／page', 'ui'),
    ('focus-ring-color', 'bg-surface', '焦點環／surface', 'ui'),
    ('color-info-text', 'color-info-bg', 'badge info', 'text'),
    ('color-neutral-text', 'color-neutral-bg', 'badge neutral／原型色帶文字', 'text'),
    ('color-warning-text', 'color-warning-bg', 'badge warning／色帶「原型」標籤', 'text'),
    ('color-warning-text', 'color-neutral-bg', '色帶非預設模擬時間（warning 字／neutral 底）', 'text'),
    ('color-success-text', 'color-success-bg', 'badge success', 'text'),
    ('color-muted-text', 'color-muted-bg', 'badge muted', 'text'),
    ('color-danger-text', 'color-danger-bg', 'badge danger／破壞性按鈕', 'text'),
    ('text-strong', 'bg-input', '按鈕 hover 字／input', 'text'),
    ('text-strong', 'color-primary-tint', '主題切換 pressed（字／tint；dark 以 surface 疊色計）', 'text'),
    ('bg-page', 'focus-ring-color', '跳到主要內容（dark：page 字／琥珀底）', 'text', 'dark'),
    ('on-primary', 'focus-ring-color', '跳到主要內容（light：白字／藍底）', 'text', 'light'),
]

def parse_tokens(css_text):
    """回傳 {'dark': {...}, 'light': {...}}；light 繼承 dark 未覆寫的值。只取 #RRGGBB 與 rgba()。"""
    def block(selector_re):
        m = re.search(selector_re + r'\s*\{(.*?)\n\}', css_text, re.S)
        out = {}
        if m:
            for name, val in re.findall(r'--([\w-]+)\s*:\s*([^;]+);', m.group(1)):
                out[name] = val.strip()
        return out
    dark = block(r'(?m)^:root')
    light = dict(dark); light.update(block(r':root\[data-theme="light"\]'))
    return {'dark': dark, 'light': light}

def to_hex(val, bg_hex):
    v = val.strip()
    if re.fullmatch(r'#[0-9A-Fa-f]{6}', v): return v.upper()
    if re.fullmatch(r'#[0-9A-Fa-f]{3}', v): return '#' + ''.join(c * 2 for c in v[1:]).upper()
    m = re.fullmatch(r'rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)', v)
    if m: return blend((int(m[1]), int(m[2]), int(m[3]), float(m[4])), bg_hex)
    return None

def token_rows(tokens):
    out = []
    for theme in ('dark', 'light'):
        t = tokens[theme]
        for item in TOKEN_PAIRS:
            fg_n, bg_n, use, kind = item[:4]
            if len(item) > 4 and item[4] != theme: continue
            surface = to_hex(t['bg-surface'], '#000000')
            bg = to_hex(t[bg_n], surface)
            fg = to_hex(t[fg_n], bg)
            out.append((f'{theme}（token）', fg, bg, f'`--{fg_n}`／`--{bg_n}`：{use}', kind))
    return out

# PM1：來源為 Dialog/Drawer、Tabs、SegmentedChoice、TextField、Toast、
# DemoPanel、PrototypeBanner 與 MockMailbox 實際使用的 token。
def pm1_rows(tokens, css_text):
    out = []
    def add(theme, t, fg, bg, use, kind='text'):
        surface = to_hex(t['bg-surface'], '#000000')
        background = to_hex(t[bg], surface)
        out.append((theme, to_hex(t[fg], background), background, use, kind))
    for theme in ('dark', 'light'):
        t = tokens[theme]
        for fg, bg, use, kind in [
            ('text-body', 'bg-surface', 'Dialog／Drawer／DemoPanel 內文', 'text'),
            ('text-muted', 'bg-surface', 'Dialog／Drawer 說明', 'text'),
            ('focus-ring-color', 'bg-surface', 'Dialog／Drawer 焦點環（CTA 保留 2px offset）', 'ui'),
            ('color-indicator', 'bg-page', 'Tabs active／page', 'ui'),
            ('color-indicator', 'bg-surface', 'Tabs active／surface', 'ui'),
            ('on-primary' if theme == 'dark' else 'color-accent-text', 'color-primary-tint', 'SegmentedChoice 選中文字（業主確認淺色深紅字）', 'text'),
            ('color-indicator', 'bg-surface', 'SegmentedChoice 紅框／surface', 'ui'),
            ('text-disabled', 'bg-input', '表單 disabled 文字', 'text'),
            ('color-danger-text', 'bg-input', '表單錯誤紅框／input', 'ui'),
            ('text-strong', 'color-neutral-bg', '色帶示範面板透明 secondary 按鈕', 'text'),
            ('text-strong', 'bg-input', '色帶示範面板 secondary hover', 'text'),
        ]:
            add(theme, t, fg, bg, use, kind)
        for tone in ('info', 'neutral', 'warning', 'success', 'muted', 'danger'):
            add(theme, t, f'color-{tone}-text', f'color-{tone}-bg', f'Toast {tone}')
        # Dialog 的 Overlay 有 fixed-dark，兩主題實際皆為 .78 黑遮罩。
        overlay = to_hex(tokens['dark']['bg-overlay'], to_hex(t['bg-page'], '#000000'))
        out.append((theme, to_hex(t['text-body'], overlay), to_hex(t['bg-surface'], overlay), 'Dialog 遮罩合成背景上不透明表面的內文', 'text'))
    # 直接解析固定淺色作用域，避免只驗證 root light 而漏掉信件覆寫。
    fixed = dict(tokens['dark'])
    block = re.search(r'\.fixed-light\s*\{(.*?)\n\}', css_text, re.S)
    if not block: raise ValueError('missing .fixed-light')
    fixed.update(dict(re.findall(r'--([\w-]+)\s*:\s*([^;]+);', block.group(1))))
    for fg, bg, use in [('text-body','bg-surface','信件內文'),('text-muted','bg-surface','信件次要文字'),('color-accent-text','bg-surface','信件連結'),('on-primary','color-primary','信件 CTA'),('focus-ring-color','bg-surface','信件焦點環')]:
        add('fixed-light', fixed, fg, bg, use, 'ui' if fg == 'focus-ring-color' else 'text')
    return out

# 表中寫死的 token 值必須與 styles/tokens.css 一致
EXPECT_VALUES = {
    'dark': {'bg-page': '#000000', 'bg-surface': '#16181A', 'bg-surface-2': '#1E2124', 'bg-input': '#252729',
             'text-body': '#E8E9ED', 'text-muted': '#A3A6B4', 'color-primary': '#C71F48', 'color-accent-text': '#FF7A96',
             'border-input': '#7A8089', 'focus-ring-color': '#FFC857', 'color-indicator': '#E32652'},
    'light': {'bg-page': '#F5F5F7', 'bg-surface': '#FFFFFF', 'bg-surface-2': '#F0F1F4', 'text-body': '#2A2D31',
              'text-muted': '#5A5E6B', 'color-accent-text': '#B4193C', 'border-input': '#7A808A',
              'focus-ring-color': '#1A4DB3', 'color-indicator': '#C71F48'},
}

def rows2(pairs):
    out = []
    for p in pairs:
        cat, fg, bg, use, kind = p[:5]
        expect_fail = len(p) > 5 and p[5] == 'expect_fail'
        r = ratio(fg, bg); ok = r >= TH[kind]
        out.append((cat, fg, bg, use, r, kind, ok, expect_fail))
    return out

def table(title, pairs):
    lines = [f'\n### {title}\n', '| 主題 | 前景 | 背景 | 用途 | 對比 | AA 門檻 | 結果 |', '| --- | --- | --- | --- | ---: | --- | --- |']
    for cat, fg, bg, use, r, kind, ok, xf in rows2(pairs):
        need = '4.5（一般文字）' if kind == 'text' else '3.0（非文字）'
        res = '通過' if ok else ('不通過（預期；以規則處理）' if xf else '**不通過**')
        lines.append(f'| {cat} | `{fg}` | `{bg}` | {use} | {r:.2f}:1 | {need} | {res} |')
    return lines

def main():
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument('--tokens', default=os.path.join(os.path.dirname(__file__), '..', '..', 'styles', 'tokens.css'))
    ap.add_argument('--out')
    ap.add_argument('--check', action='store_true')
    a = ap.parse_args()
    css_text = open(a.tokens, encoding='utf-8').read()
    tokens = parse_tokens(css_text)
    problems = []
    for theme, exp in EXPECT_VALUES.items():
        for name, val in exp.items():
            got = tokens[theme].get(name, '').upper()
            if got != val: problems.append(f'token 值不一致：{theme} --{name} 表內 {val}、tokens.css {got or "（缺）"}')
    tok = token_rows(tokens)
    groups = [('參考站原始配色（僅供對照，不列入檢查）', REF), ('本案 dark（原報告）', DARK), ('本案 light（原報告）', LIGHT),
              ('設計計畫 §8.3 v0.2 新增色組', V02), ('淺色主題＋Hero 內焦點環（TD-2）', HERO), ('由 styles/tokens.css 解析的 token 組合', tok), ('PM1 新增色組（依元件與固定信件作用域）', pm1_rows(tokens, css_text))]
    lines = ['<!-- generated by ci/contrast/contrast.py (PM0) -->', f'<!-- TINT_NEW={TINT_NEW} HERO_GLOW={HERO_GLOW} -->']
    for title, pairs in groups: lines += table(title, pairs)
    checked = [x for title, p in groups[1:] for x in rows2(p)]
    unexpected = [x for x in checked if not x[6] and not x[7]]
    expected_fail_passed = [x for x in checked if x[6] and x[7]]
    summary = (f'\n<!-- checked {len(checked)} pairs; unexpected fails {len(unexpected)}; '
               f'expected fails {sum(1 for x in checked if x[7])}; token mismatches {len(problems)} -->')
    lines.append(summary)
    text = '\n'.join(lines) + '\n'
    if a.out:
        open(a.out, 'w', encoding='utf-8').write(text)
    else:
        print(text)
    print(f'contrast：檢查 {len(checked)} 組；非預期不通過 {len(unexpected)}；預期不通過（以規則處理）'
          f'{sum(1 for x in checked if x[7])}；token 值不一致 {len(problems)}', file=sys.stderr)
    for x in unexpected: print('FAIL', x[:6], file=sys.stderr)
    for x in expected_fail_passed: print('NOTE 預期不通過的組合現在通過了：', x[:4], file=sys.stderr)
    for p in problems: print('FAIL', p, file=sys.stderr)
    if a.check and (unexpected or problems): sys.exit(1)

if __name__ == '__main__':
    main()
