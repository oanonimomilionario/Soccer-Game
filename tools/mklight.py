#!/usr/bin/env python3
"""Gera css/light.css: versão clara (branco com letras azul-escuras) das regras de cor de ui.css, theme.css e fifa.css.
Cada regra com cor clara de texto / fundo escuro ganha uma cópia com o prefixo body.lt e as cores convertidas.
Rode de novo sempre que mudar as folhas de estilo: python3 tools/mklight.py"""
import re, colorsys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = ['css/ui.css', 'css/theme.css', 'css/fifa.css']
# partes que continuam escuras (partida, cenas, cartas, troféus, carregamento)
SKIP = re.compile(r'#rtv|#rtf|#uclv|#pre\b|#spd|#bnch|#bted|#ffb|#ffsub|#cnall|#divov|#hud|#touch|#pz\b|#cb\b|#rtg|#msg|#skip|#rv\b|#ph\b|canvas|\.fcard|\.fc-|#trn|\.trhud|\.trmsg|\.trtut|#mcards|\.mcd|#arr\b|\.arr|#bdo|\.bdo|#rot\b|\.cine|cinema|#ui\.load|\.ldball|\.ldbar|\.lhead|\.lwrap|#ui\.lang|\.lang|\.trfi|\.trf\b|\.tinfo|\.ticr|\.ftag|body\.intro|body\.spect|body\.setp|body\.btned|\.btned|#bS|#bA|\.tb\b|\.capbox .cpki svg|\.pdb|\.bust|\.figbox|\.fig\b|\.fig |\.celth|\.btth|\.lgbig img|\.lud|\.lub|#tpitch|\.pitch|\.lupitch|\.mspitch|\.msbar|\.advcal|\.drbig|\.tile \.ic|\.tile::before|data-cmp|\.ft\b|\.ftbg|\.ftx|\.ftbadge|\.ft:|\.ft\.|fifa-bg|\[data-th|\.ti(lg|tx|tot|fc|hs|ro|st|ft|hd|cr)\b')
RAW_NO = re.compile(r'\[data-th|fifa-bg|\.modal|#cfm|#bnch|#pre|\.figbox|\.ft::after|\.ftbadge')
NAMED = {'white': (255, 255, 255, 1), 'black': (0, 0, 0, 1), 'transparent': None}
NAVY = (11, 31, 77)

def parse_col(tok):
    t = tok.strip().lower()
    if t in NAMED: return NAMED[t]
    m = re.fullmatch(r'#([0-9a-f]{3,8})', t)
    if m:
        h = m.group(1)
        if len(h) in (3, 4): h = ''.join(c * 2 for c in h)
        r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
        a = int(h[6:8], 16) / 255 if len(h) == 8 else 1
        return (r, g, b, a)
    m = re.fullmatch(r'rgba?\(([^)]*)\)', t)
    if m:
        p = [x.strip() for x in re.split(r'[,\s/]+', m.group(1)) if x.strip()]
        try:
            r, g, b = [float(x) for x in p[:3]]
            a = float(p[3].rstrip('%')) / (100 if p[3].endswith('%') else 1) if len(p) > 3 else 1
            return (r, g, b, a)
        except Exception:
            return None
    return None

def fmt(r, g, b, a):
    r, g, b = [int(round(max(0, min(255, x)))) for x in (r, g, b)]
    return f'#{r:02x}{g:02x}{b:02x}' if a >= 0.999 else f'rgba({r},{g},{b},{round(a, 3)})'

def hls(c):
    return colorsys.rgb_to_hls(c[0] / 255, c[1] / 255, c[2] / 255)

def lumY(c):
    f = lambda v: (v / 255 / 12.92) if v / 255 <= .03928 else ((v / 255 + .055) / 1.055) ** 2.4
    return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2])

def map_text(c):
    if c is None: return None
    h, l, s = hls(c); a = c[3]
    if lumY(c) < 0.28 and l < 0.6: return None  # já é escura o bastante para fundo branco
    if s < 0.3 or l > 0.93:   # branco / cinza claro -> azul-marinho (mais claro quanto mais apagado)
        k = (1 - l) / 0.45      # 0 = branco puro, 1 = cinza médio
        mix = min(1, k * 0.9)
        base = NAVY; mut = (84, 104, 146)
        rgb = [base[i] + (mut[i] - base[i]) * mix for i in range(3)]
        return fmt(*rgb, a)
    # cor clara e saturada (dourado, azul claro, verde): escurece mantendo o tom
    for l2 in (0.40, 0.36, 0.32, 0.28, 0.24):
        r, g, b = colorsys.hls_to_rgb(h, l2, min(1, s * 1.05))
        if lumY((r * 255, g * 255, b * 255)) < 0.16: break
    return fmt(r * 255, g * 255, b * 255, a)

def map_bg(c):
    if c is None: return None
    h, l, s = hls(c); a = c[3]
    if l > 0.88 and a < 0.5:        # véu branco sobre escuro -> véu azul sobre claro
        return fmt(*NAVY, min(0.14, a * 0.85))
    if l < 0.12 and a < 0.75:       # véu preto -> véu azul bem leve
        return fmt(*NAVY, min(0.10, a * 0.22))
    if l < 0.32 and s < 0.6:        # fundo escuro (azulado/cinza) -> branco azulado
        l2 = 0.985 - l * 0.12
        r, g, b = colorsys.hls_to_rgb(0.6, l2, 0.45)
        return fmt(r * 255, g * 255, b * 255, max(a, 0.9) if a > 0.5 else a)
    if lumY(c) < 0.035 and a > 0.4:  # fundo escuro colorido -> versão bem clara do mesmo tom
        r, g, b = colorsys.hls_to_rgb(h, 0.95, min(.6, s))
        return fmt(r * 255, g * 255, b * 255, max(a, 0.9))
    return None

def map_line(c):
    if c is None: return None
    h, l, s = hls(c); a = c[3]
    if l > 0.85 and a < 0.6: return fmt(*NAVY, min(0.22, a * 1.1))
    if l < 0.2: return fmt(*NAVY, min(0.18, a * 0.3))
    return None

def map_shadow(c):
    if c is None: return None
    h, l, s = hls(c); a = c[3]
    if l < 0.2: return fmt(*NAVY, min(0.16, a * 0.4))
    if l > 0.85 and a < 0.6: return fmt(255, 255, 255, a)
    return None

COLRE = re.compile(r'#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\bwhite\b|\bblack\b')

def conv_value(prop, val):
    if 'var(' in val and not COLRE.search(val): return None
    f = {'color': map_text, 'fill': map_text, 'stroke': map_text}.get(prop)
    if f is None:
        if prop.startswith('background'): f = map_bg
        elif prop.startswith('border') or prop.startswith('outline'): f = map_line
        elif prop in ('box-shadow',): f = map_shadow
        elif prop == 'text-shadow': return 'none' if COLRE.search(val) else None
        else: return None
    changed = [False]
    def rep(m):
        c = parse_col(m.group(0)); n = f(c)
        if n is None: return m.group(0)
        changed[0] = True; return n
    out = COLRE.sub(rep, val)
    return out if changed[0] else None

PROPS = ('color', 'fill', 'stroke', 'background', 'background-color', 'background-image', 'border', 'border-color', 'border-top', 'border-bottom',
         'border-left', 'border-right', 'border-top-color', 'border-bottom-color', 'box-shadow', 'text-shadow', 'outline', 'outline-color')

def split_decls(body):
    out, depth, cur = [], 0, ''
    for ch in body:
        if ch == '(': depth += 1
        elif ch == ')': depth -= 1
        if ch == ';' and depth == 0:
            out.append(cur); cur = ''
        else: cur += ch
    if cur.strip(): out.append(cur)
    return out

# partes do jogo que continuam escuras no visual claro (sobre o campo): as regras claras não valem dentro delas
OVL = ':not(:where(#pre *,#bnch *,#hud *,#touch *,#uclv *,#rtv *,#rtf *,#arr *,#rv *,#ph *,#cnall *,#ffsub *,#msg *,#tmov *,#kitsel *))'
def excl(s):
    m = re.search(r'(::?(before|after|placeholder|selection|marker|first-letter|first-line|-webkit-[\w-]+))+\s*$', s)
    if m: return s[:m.start()] + OVL + s[m.start():]
    return s + OVL
def prefix_sel(sel):
    out = []
    for s in split_top(sel, ','):
        s = s.strip()
        if not s or SKIP.search(s): continue
        if s.startswith(':root') or s.startswith('html'): continue
        if s.startswith('body'):
            m = re.match(r'body((?:[.\[#:][^\s>+~]*)?)(.*)', s, re.S)
            out.append(excl('body.lt' + m.group(1) + m.group(2)))
        else:
            out.append(excl('body.lt ' + s))
    return ','.join(out)

def split_top(s, sep):
    out, depth, cur = [], 0, ''
    for ch in s:
        if ch in '([': depth += 1
        elif ch in ')]': depth -= 1
        if ch == sep and depth == 0: out.append(cur); cur = ''
        else: cur += ch
    out.append(cur); return out

def strip_comments(css): return re.sub(r'/\*.*?\*/', '', css, flags=re.S)

def walk(css, out, media=None):
    i, n = 0, len(css)
    while i < n:
        j = css.find('{', i)
        if j < 0: break
        head = css[i:j].strip()
        # acha o fechamento correspondente
        depth, k = 1, j + 1
        while k < n and depth:
            if css[k] == '{': depth += 1
            elif css[k] == '}': depth -= 1
            k += 1
        body = css[j + 1:k - 1]
        if head.startswith('@media') or head.startswith('@supports'):
            sub = []; walk(body, sub)
            if sub: out.append(head + '{' + ''.join(sub) + '}')
        elif head.startswith('@'):
            pass  # keyframes, font-face
        else:
            sel = prefix_sel(head)
            bgcols, has_color = [], False
            for d in split_decls(body):
                if ':' not in d: continue
                p0, v0 = d.split(':', 1); p0 = p0.strip().lower()
                if p0 == 'color': has_color = True
                if p0.startswith('background'):
                    for m in COLRE.finditer(v0):
                        c = parse_col(m.group(0))
                        if c and c[3] >= 0.35: bgcols.append(c)
            def stays_dark(skip):
                if not bgcols: return False
                cols = bgcols if skip else [(parse_col(map_bg(c) or fmt(*c)) or c) for c in bgcols]
                # mistura sobre fundo claro (o visual claro): véu transparente não escurece nada
                ys = [lumY(c) * c[3] + (1 - c[3]) * (0 if skip else 0.92) for c in cols]
                return sum(ys) / len(ys) < 0.12
            if not sel:
                # partes que ficam escuras: sem cor própria, o texto herdaria o azul do visual claro
                if bgcols and not has_color and stays_dark(True) and not RAW_NO.search(head):
                    raw = ','.join(excl('body.lt ' + x.strip()) for x in split_top(head, ',') if x.strip() and not x.strip().startswith((':root', 'html', 'body')))
                    if raw: out.append(raw + '{color:#fff}')
            if sel:
                dark_bg = stays_dark(False)
                decls = []
                for d in split_decls(body):
                    if ':' not in d: continue
                    p, v = d.split(':', 1); p = p.strip().lower(); v = v.strip()
                    if p not in PROPS: continue
                    imp = '!important' in v; v = v.replace('!important', '').strip()
                    if dark_bg and p in ('color', 'fill', 'stroke', 'text-shadow'): continue
                    nv = conv_value(p, v)
                    if nv: decls.append(f'{p}:{nv}{"!important" if imp else ""}')
                if dark_bg and not has_color: decls.append('color:#fff')
                if decls: out.append(sel + '{' + ';'.join(decls) + '}')
        i = k

def main():
    out = ['/* gerado por tools/mklight.py — não edite à mão (os ajustes finos ficam em css/light2.css) */']
    for f in SRC:
        css = strip_comments(open(os.path.join(ROOT, f), encoding='utf-8').read())
        rules = []; walk(css, rules)
        out.append(f'/* {f} */'); out.extend(rules)
    txt = '\n'.join(out) + '\n'
    open(os.path.join(ROOT, 'css/light.css'), 'w', encoding='utf-8').write(txt)
    print('css/light.css', len(txt), 'bytes', sum(1 for l in out if '{' in l), 'regras')

if __name__ == '__main__':
    main()
