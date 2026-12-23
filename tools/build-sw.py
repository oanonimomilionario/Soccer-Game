# Gera o sw.js com a lista de todos os arquivos do jogo e um nome de cache novo a cada mudança.
# O GitHub Actions roda este script antes de publicar; localmente: python3 tools/build-sw.py
import os,json,hashlib
os.chdir(os.path.join(os.path.dirname(__file__),'..'))
SKIP={'sw.js','README.md','.nojekyll','.gitignore','LICENSE'}
files=[]
for root,dirs,fs in os.walk('.'):
    dirs[:]=[d for d in dirs if d not in('.git','.github','tools','android','build')]
    for f in fs:
        p=os.path.join(root,f)[2:].replace(os.sep,'/')
        if p not in SKIP and not p.startswith('assets/music/pl/'):files.append(p)
files.sort()
h=hashlib.sha1()
for f in files:h.update(f.encode());h.update(open(f,'rb').read())
ver=h.hexdigest()[:10]
tpl=open('tools/sw.template.js',encoding='utf-8').read()
open('sw.js','w',encoding='utf-8').write(tpl.replace('__VERSION__',ver).replace('__FILES__',json.dumps(['./']+files)))
print('sw.js:',len(files),'arquivos, cache',ver)
