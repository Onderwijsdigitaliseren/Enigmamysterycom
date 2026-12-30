"""Zet de geopende (gratis) versies van de vroegere Pro-spellen in spel/, met de zoekmachine-kop van het oude omhulsel."""
import re, sys
from pathlib import Path
open_dir, live_spel, doel = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
TAGS = [r'<link rel="canonical"[^>]*>', r'<link rel="alternate" hreflang="[^"]*"[^>]*>', r'<meta name="description"[^>]*>',
        r'<meta property="og:[^"]*"[^>]*>', r'<meta name="twitter:[^"]*"[^>]*>', r'<meta name="theme-color"[^>]*>',
        r'<link rel="icon"[^>]*>', r'<link rel="apple-touch-icon"[^>]*>']
def sleutel(tag):
    m = re.search(r'(rel|name|property)="([^"]*)"(?:[^>]*hreflang="([^"]*)")?', tag)
    return (m.group(2), m.group(3) or "", re.search(r'sizes="([^"]*)"', tag).group(1) if 'sizes="' in tag else "")
for f in sorted(open_dir.glob("*.html")):
    plat = f.read_text(encoding="utf-8")
    wrap = (live_spel / f.name).read_text(encoding="utf-8")
    whead = wrap[:wrap.index("</head>")]
    m = re.search(r"</head>", plat); assert m, f.name
    phead = plat[:m.start()]
    heeft = {sleutel(t) for pat in TAGS for t in re.findall(pat, phead)}
    extra = [t for pat in TAGS for t in re.findall(pat, whead) if sleutel(t) not in heeft]
    assert 'gfpro' not in plat and 'gf-pro' not in plat, f.name
    if extra:
        t = re.search(r"</title>", phead); assert t, f.name
        plat = plat[:t.end()] + "\n" + "\n".join(extra) + plat[t.end():]
    if f.name == "texel-house.html":   # geen Ko-fi-knop meer: de volgende aflevering mag gewoon direct
        for a, b in (('kofi:"Support on Ko-fi · continue now"', 'kofi:"Continue now"'),
                     ('kofi:"Steun via Ko-fi · direct verder"', 'kofi:"Direct verder"'),
                     ('if(confirm(T("kofi")+"?")){window.open(KOFI,"_blank");S.force[n]=1;', 'if(confirm(T("kofi")+"?")){S.force[n]=1;'),
                     ('ko.href=KOFI;ko.onclick=()=>{', 'ko.removeAttribute("href");ko.removeAttribute("target");ko.style.cursor="pointer";ko.onclick=()=>{')):
            assert plat.count(a) == 1, (f.name, a); plat = plat.replace(a, b)
    (doel / f.name).write_text(plat, encoding="utf-8")
    print(f"{f.name:28s} +{len(extra)} kopregels")
