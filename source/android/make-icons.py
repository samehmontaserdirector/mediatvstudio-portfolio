# Launcher icons: black ground, thin gold ring, gold Cinzel "M" with a short rule.
# Run from the app dir (needs Cinzel-Bold.ttf, converted from src/fonts/cinzel-700-latin.woff2).
from PIL import Image, ImageDraw, ImageFont
import os, sys
BLACK=(8,8,8); GOLD=(245,185,0)
S=1024; SS=4; W=S*SS
FONT=sys.argv[1] if len(sys.argv)>1 else 'Cinzel-Bold.ttf'
OUT=sys.argv[2] if len(sys.argv)>2 else 'res'

def master(transparent=False, round_mask=False):
    img=Image.new('RGBA',(W,W),(0,0,0,0)); d=ImageDraw.Draw(img); c=W//2
    if not transparent:
        if round_mask: d.ellipse([0,0,W-1,W-1], fill=BLACK+(255,))
        else: d.rectangle([0,0,W,W], fill=BLACK+(255,))
    r=int(W*0.455); w=max(3,int(W*0.011))
    d.ellipse([c-r,c-r,c+r,c+r], outline=GOLD+(255,), width=w)
    font=ImageFont.truetype(FONT, int(W*0.40)); txt='M'
    bb=d.textbbox((0,0),txt,font=font); tw=bb[2]-bb[0]; th=bb[3]-bb[1]
    d.text((c-tw/2-bb[0], c-th/2-bb[1]-int(W*0.045)), txt, font=font, fill=GOLD+(255,))
    rw=int(W*0.085); ry=c+int(W*0.215)
    d.line([c-rw, ry, c+rw, ry], fill=GOLD+(255,), width=max(3,int(W*0.009)))
    return img.resize((S,S), Image.LANCZOS)

sq=master(); rd=master(round_mask=True); fg_full=master(transparent=True)
inner=int(S*0.62)
fg=Image.new('RGBA',(S,S),(0,0,0,0))
fg.paste(fg_full.resize((inner,inner), Image.LANCZOS), ((S-inner)//2,(S-inner)//2), fg_full.resize((inner,inner), Image.LANCZOS))
for d,px in [('mdpi',48),('hdpi',72),('xhdpi',96),('xxhdpi',144),('xxxhdpi',192)]:
    os.makedirs(f'{OUT}/mipmap-{d}', exist_ok=True)
    sq.resize((px,px), Image.LANCZOS).save(f'{OUT}/mipmap-{d}/ic_launcher.png')
    rd.resize((px,px), Image.LANCZOS).save(f'{OUT}/mipmap-{d}/ic_launcher_round.png')
for d,px in [('mdpi',108),('hdpi',162),('xhdpi',216),('xxhdpi',324),('xxxhdpi',432)]:
    os.makedirs(f'{OUT}/mipmap-{d}', exist_ok=True)
    fg.resize((px,px), Image.LANCZOS).save(f'{OUT}/mipmap-{d}/ic_launcher_foreground.png')
sq.save('icon-preview.png')
print('icons written to', OUT)
