"""FAVO rangjelvények generálása (2026-11-12-i végleges ranglista).
n# Futtatás: python3 scripts/make_badges.py public/images public/images/favo-mark.svg

Szabályok: nincs római szám és semmilyen szám a jelvényen; a szintet a szikrák /
lángok / csillagok száma mutatja; nem katonás (nincs szárny, szalag, csík, sáv).
"""
import math
import re
import sys

OUT = sys.argv[1]
mark = open(sys.argv[2]).read()
letters = re.findall(r'<path d="([^"]+)" fill="([^"]+)"/>', mark)[1:5]

FAMILIES = {
    "szikra": dict(levels=3, sym="spark", g=("#4FD1FF", "#0E96D5"), inner="#BFEFFF"),
    "lang": dict(levels=3, sym="flame", g=("#FFB547", "#F0532E"), inner="#FFE0B8"),
    "csillag": dict(levels=3, sym="star", g=("#9C82FF", "#4B39D6"), inner="#DCD3FF"),
    "legenda": dict(levels=2, sym="star", g=("#F9C93C", "#B97800"), inner="#FFF0B8"),
    "favo-one": dict(levels=1, sym="spark", g=("#3A3A42", "#0E0E10"), inner="#1EBEF0"),
}

SYM = {
    # 4 ágú szikra
    "spark": "M0,-11 C1.2,-3.4 3.4,-1.2 11,0 C3.4,1.2 1.2,3.4 0,11 C-1.2,3.4 -3.4,1.2 -11,0 C-3.4,-1.2 -1.2,-3.4 0,-11Z",
    # láng
    "flame": "M0.6,-11.5 C5.2,-6.8 9,-2.6 9,3 C9,8.2 5,11.5 0,11.5 C-5,11.5 -9,8.2 -9,3 C-9,-0.8 -6.6,-3.3 -5,-6.8 "
             "C-3.6,-4 -2.4,-2.9 -0.9,-2.4 C0.4,-5.4 0.9,-8.4 0.6,-11.5Z "
             "M0,10 C2.6,10 4.3,8.2 4.3,5.8 C4.3,3.2 2.5,1.4 0.8,-0.6 C0.3,1.8 -0.9,2.9 -2.4,3.6 C-3.6,4.3 -4.3,5 -4.3,6.2 "
             "C-4.3,8.4 -2.4,10 0,10Z",
    # 5 ágú csillag
    "star": None,
}


def star_path(r=11.5, r2=4.9):
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        rr = r if i % 2 == 0 else r2
        pts.append(f"{rr*math.cos(a):.2f},{rr*math.sin(a):.2f}")
    return "M" + " L".join(pts) + "Z"


SYM["star"] = star_path()


def hexagon(cx, cy, r):
    pts = []
    for i in range(6):
        a = math.radians(-90 + 60 * i)
        pts.append(f"{cx + r*math.cos(a):.2f},{cy + r*math.sin(a):.2f}")
    return "M" + " L".join(pts) + "Z"


def badge(fam, level):
    f = FAMILIES[fam]
    gid = f"g-{fam}-{level}"
    one = fam == "favo-one"
    big = fam == "legenda"
    parts = [
        f'<svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">',
        "<defs>",
        f'<linearGradient id="{gid}" x1="100" y1="22" x2="100" y2="178" gradientUnits="userSpaceOnUse">'
        f'<stop stop-color="{f["g"][0]}"/><stop offset="1" stop-color="{f["g"][1]}"/></linearGradient>',
        f'<linearGradient id="{gid}-v" x1="70" y1="100" x2="132" y2="100" gradientUnits="userSpaceOnUse">'
        '<stop stop-color="#0071BC"/><stop offset="0.9" stop-color="#1EBEF0"/></linearGradient>',
        f'<radialGradient id="{gid}-shine" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" '
        'gradientTransform="translate(78 52) rotate(55) scale(120 90)">'
        '<stop stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>',
        "</defs>",
    ]
    hx = hexagon(100, 100, 74)
    # alap: lekerekített hatszög (vastag, kerek csatlakozású körvonal)
    parts.append(f'<path d="{hx}" fill="url(#{gid})" stroke="url(#{gid})" stroke-width="20" stroke-linejoin="round"/>')
    parts.append(f'<path d="{hx}" fill="url(#{gid}-shine)"/>')
    # belső keret
    inner_col = f["inner"]
    parts.append(
        f'<path d="{hexagon(100, 100, 66)}" stroke="{inner_col}" stroke-opacity="{0.95 if one else 0.7}" '
        f'stroke-width="{3 if one else 2.5}" stroke-linejoin="round"/>'
    )
    # FAVO betűk középen
    s = 2.35
    tx, ty = 100 - 25.3 * s, (88 if not one else 92) - 25 * s
    letter_fill = []
    for d, fill in letters:
        # színes alapon minden betű fehér; a fekete FAVO One-on a V kék, mint a logóban
        fill = f"url(#{gid}-v)" if (one and fill.startswith("url")) else "white"
        letter_fill.append(f'<path d="{d}" fill="{fill}"/>')
    parts.append(f'<g transform="translate({tx:.2f} {ty:.2f}) scale({s})">' + "".join(letter_fill) + "</g>")
    # szint-szimbólumok
    sym = SYM[f["sym"]]
    sc = 1.4 if big else (1.18 if f["sym"] == "flame" else 1.0)
    gap = 30 if big else 25
    y = 142 if not one else 38
    n = level
    xs = [100 + (i - (n - 1) / 2) * gap for i in range(n)]
    sym_fill = "#ffffff" if not one else "#1EBEF0"
    for x in xs:
        parts.append(f'<path d="{sym}" transform="translate({x:.1f} {y}) scale({sc})" fill="{sym_fill}"/>')
    if one:
        # FAVO One: kék gyűrű a kerület mentén
        parts.append(
            f'<path d="{hexagon(100, 100, 84)}" stroke="#1EBEF0" stroke-opacity=".9" stroke-width="3" stroke-linejoin="round"/>'
        )
    parts.append("</svg>")
    return "\n".join(parts) + "\n"


for fam, f in FAMILIES.items():
    for lvl in range(1, f["levels"] + 1):
        name = f"rank-{fam}-{lvl}.svg" if f["levels"] > 1 else f"rank-{fam}.svg"
        open(f"{OUT}/{name}", "w").write(badge(fam, lvl))
        print(name)
