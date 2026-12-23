#!/usr/bin/env python3
"""Empacota logos PNG num arquivo JS (WebP em base64) para não estourar o limite de arquivos do artifact.
uso: python3 tools/mkpack.py js/logopack_pt.js 192 88 tools/packsrc/pt/*.png
Cada logo vira LOGO_PACK['nome'] e o js/logopack.js troca logos/nome.png pelo dado embutido."""
import sys,io,base64,os
from PIL import Image
out,size,q=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);files=sys.argv[4:]
parts=[]
for f in sorted(files):
    n=os.path.basename(f)[:-4];im=Image.open(f).convert('RGBA')
    if im.size[0]!=size:im=im.resize((size,size),Image.LANCZOS)
    b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6)
    parts.append(f'"{n}":"data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}"')
open(out,'w').write('// gerado por tools/mkpack.py — logos embutidos (não edite à mão)\nObject.assign(LOGO_PACK,{\n'+',\n'.join(parts)+'});\n')
print(out,len(parts),'logos',os.path.getsize(out)//1024,'KB')
