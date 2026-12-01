import re,subprocess,sys
s=open('/tmp/parte2-out/gabarito-av1p2-q1.html',encoding='utf8').read()
blocks=[b for a,b in re.findall(r'<script([^>]*)>(.*?)</script>',s,re.S) if 'type="text/babel"' in a]
assert len(blocks)==1 and len(blocks[0])>30000, (len(blocks), [len(b) for b in blocks])
open('page.jsx','w',encoding='utf8').write(blocks[0])
r=subprocess.run(['/Users/agvms/Developer/never-paying-excalidraw-again/node_modules/.bin/esbuild','page.jsx','--loader:.jsx=jsx','--log-level=error'],capture_output=True,text=True)
print('page.jsx bytes',len(blocks[0]),'| esbuild rc',r.returncode,'| saida bytes',len(r.stdout),'| stderr:',r.stderr[:800] or '(vazio)')
