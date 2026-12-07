import numpy as np
from PIL import Image, ImageDraw, ImageOps, ImageFilter
BASE='death-work/01735/'
def vlines(f,y0,y1,x0=1100,x1=1600,thr=0.75):
    im=Image.open(BASE+f'{f}.jpg').convert('L'); a=np.asarray(im).astype(float)
    band=a[y0:y1,x0:x1]; dark=(band<120).sum(axis=0)/(y1-y0)
    out=[];prev=-9
    for i,v in enumerate(dark):
        if v>thr:
            x=x0+i
            if x-prev>3: out.append(x)
            prev=x
    return out
def pair(f,y0,y1,tag,name_x=(150,1100),val_x=(1080,1900),k=2.6):
    im=Image.open(BASE+f'{f}.jpg').convert('L')
    L=im.crop((name_x[0],y0,name_x[1],y1)); L=L.resize((int(L.width*k),int(L.height*k)),Image.LANCZOS)
    R=im.crop((val_x[0],y0,val_x[1],y1)); R=R.resize((int(R.width*k),int(R.height*k)),Image.LANCZOS)
    ls=vlines(f,y0,y1)
    tiles=[]
    for img,lab in ((L,'LEVO (datum/ime)'),(R,'DESNO (spol/starost/vzrok)')):
        img=ImageOps.autocontrast(img,cutoff=1).filter(ImageFilter.UnsharpMask(2,160,2)).convert('RGB')
        d=ImageDraw.Draw(img); d.text((4,2),f'{f} {tag} {lab} y{y0}-{y1}',fill=(200,0,0))
        if lab.startswith('DESNO'):
            for g in ls:
                if val_x[0]<=g<val_x[1]:
                    xx=int((g-val_x[0])*k); d.line([(xx,0),(xx,img.height)],fill=(255,0,0),width=1); d.text((xx+2,2),str(g),fill=(200,0,0))
        tiles.append(img)
    W=max(t.width for t in tiles); H=sum(t.height+8 for t in tiles)
    out=Image.new('RGB',(W,H),'white'); y=0
    for t in tiles: out.paste(t,(0,y)); y+=t.height+8
    out.save(f'p277-work10/{f}_{tag}.png')
    print(f'{f} {tag} → p277-work10/{f}_{tag}.png  črte:{ls}')
