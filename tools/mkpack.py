#!/usr/bin/env python3
"""Empacota logos PNG num arquivo JS (WebP em base64) para não estourar o limite de arquivos do artifact.
uso: python3 tools/mkpack.py js/logopack_pt.js 192 88 tools/packsrc/pt/*.png
     (192 = lado máximo em pixels; logos menores ficam do tamanho original e a proporção é mantida)
Cada logo vira LOGO_PACK['nome'] e o js/logopack.js troca logos/nome.png pelo dado embutido.
Para cada logo usa WebP sem perda quando fica quase do mesmo tamanho (cores chapadas e bordas limpas).
Até 100 logos por arquivo (acima de algumas centenas de imagens embutidas o artifact não pode ser revisado)."""
import sys,io,base64,os
from PIL import Image
out,size,q=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);files=sorted(sys.argv[4:])
assert len(files)<=100,'no máximo 100 logos por pacote'
parts=[]
for f in files:
    n=os.path.basename(f)[:-4];im=Image.open(f).convert('RGBA')
    if max(im.size)>size:im.thumbnail((size,size),Image.LANCZOS)
    b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6);lossy=b.getvalue()
    b=io.BytesIO();im.save(b,'WEBP',lossless=True,method=6);ll=b.getvalue()
    data=ll if len(ll)<=len(lossy)*1.15 else lossy
    parts.append(f'"{n}":"data:image/webp;base64,{base64.b64encode(data).decode()}"')
tail='\nwindow.logoRescan&&logoRescan();\n' if '--rescan' in os.environ.get('MKPACK','') else '\n'
open(out,'w').write('// gerado por tools/mkpack.py — logos embutidos (não edite à mão)\nObject.assign(LOGO_PACK,{\n'+',\n'.join(parts)+'});'+tail)
print(out,len(parts),'logos',os.path.getsize(out)//1024,'KB')
