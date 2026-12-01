import sys, zipfile, re, html
src, out = sys.argv[1], sys.argv[2]
z = zipfile.ZipFile(src)
slides = sorted([n for n in z.namelist() if re.match(r'ppt/slides/slide\d+\.xml$', n)], key=lambda n:int(re.findall(r'\d+',n)[0]))
with open(out,'w') as f:
    for n in slides:
        x = z.read(n).decode('utf8')
        paras = re.findall(r'<a:p>.*?</a:p>|<a:p .*?</a:p>', x, flags=re.S)
        f.write(f"\n=== {n.split('/')[-1]} ===\n")
        for p in paras:
            t = ''.join(re.findall(r'<a:t>(.*?)</a:t>', p, flags=re.S))
            if t.strip(): f.write(html.unescape(t)+"\n")
