#!/usr/bin/env python3
"""Fits the painted clothes to Pip.

python3 tools/wear.py SHEET.jpg   (the green-screen sheet of clothes; run tools/pictures.py first)
Cuts each thing out, takes away the parts that go behind her, and prints where each one sits for js/art.js.
"""
import pathlib, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
out = pathlib.Path(__file__).resolve().parent.parent / 'pictures'
x = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32) / 255
alpha = 1 - np.clip((x[..., 1] - np.maximum(x[..., 0], x[..., 2]) - .06) / .74, 0, 1)
rgb = np.clip((x - (1 - alpha[..., None]) * np.array([0, 1, 0], np.float32)) / np.maximum(alpha, .02)[..., None], 0, 1)
rgb[..., 1] = np.minimum(rgb[..., 1], np.maximum(rgb[..., 0], rgb[..., 2]))
alpha[alpha < .06] = 0
a = np.dstack([rgb, alpha])
def pic(a): return Image.fromarray((np.clip(a,0,1)*255).round().astype(np.uint8),'RGBA')
PIP=Image.open(out / 'pip.webp').convert('RGBA'); M=200 # room round her for the hat
def piece(box, off=(250,130), erase=None, flip=False):
    l,t,r,b=[v+off[i%2] for i,v in enumerate(box)]
    im=pic(a[t:b,l:r])
    if erase:
        m=Image.new('L',im.size,0); d=ImageDraw.Draw(m)
        for poly in erase: d.polygon([(x+off[0]-l,y+off[1]-t) for x,y in poly],fill=255)
        m=np.asarray(m.filter(ImageFilter.GaussianBlur(1.2))).astype(float)/255
        q=np.asarray(im).copy(); q[...,3]=(q[...,3]*(1-m)).astype(np.uint8); im=Image.fromarray(q)
    return im.transpose(Image.FLIP_LEFT_RIGHT) if flip else im
def put(layer,im,x,y,k,rot=0,ky=None):
    im=im.convert('RGBa').resize((round(im.width*k),round(im.height*(ky or k))),Image.LANCZOS)
    im=im.convert('RGBA')
    if rot: im=im.convert('RGBa').rotate(rot,Image.BICUBIC,expand=True).convert('RGBA')
    layer.alpha_composite(im,(round(x)+M,round(y)+M))
def layer(): return Image.new('RGBA',(874+2*M,1000+2*M))
(out / 'wear').mkdir(exist_ok=True)
P=np.asarray(PIP).astype(float)
def under(l,box,red):
    # let mane (red) or a whole region of Pip stay in front
    x0,y0,x1,y1=box; q=np.asarray(l).copy().astype(float); s=P[y0:y1,x0:x1]
    m=np.clip((s[...,0]-s[...,1]-45)/40,0,1)*s[...,3]/255 if red else s[...,3]/255
    m=np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(.8)))/255.
    q[y0+M:y1+M,x0+M:x1+M,3]*=1-m
    return Image.fromarray(q.astype(np.uint8))
hat=piece((20,10,510,570),erase=[[(0,440),(38,446),(66,500),(105,502),(150,467),(200,433),(260,402),(340,374),(400,364),(440,364),(462,378),(500,380),(510,570),(0,570)]])
crown=piece((655,190,1280,560),erase=[[(655,478),(740,480),(765,440),(835,430),(860,420),(905,398),(950,350),(1050,368),(1110,366),(1128,392),(1185,400),(1215,425),(1280,425),(1280,560),(655,560)]])
S=(250,750)
scarf=piece((40,10,510,640),S,[[(86,0),(86,84),(126,90),(135,118),(165,162),(210,193),(255,213),(275,197),(305,193),(345,190),(372,187),(395,170),(418,140),(424,110),(430,84),(476,80),(480,0)]])
blanket=piece((580,50,1550,670),S,[[(733,120),(733,50),(945,50),(946,112),(962,130),(978,180),(976,230),(958,268),(930,284),(890,278),(840,255),(800,225),(770,212),(752,190)]],True)
def boot(box,hole):
    l,t,r,b=box; im=pic(a[t:b,l:r]); x,y,rx,ry=hole
    m=Image.new('L',im.size,0); d=ImageDraw.Draw(m); d.ellipse((x-rx-l,y-ry-t,x+rx-l,y+ry-t),fill=255); d.rectangle((x-rx+6-l,0,x+rx-6-l,y-t),fill=255)
    q=np.asarray(im).copy(); q[...,3]=(q[...,3]*(1-np.asarray(m.filter(ImageFilter.GaussianBlur(1.5)))/255.)).astype(np.uint8); return Image.fromarray(q)
boots=[boot((405,1470,612,1740),(500,1494,52,13)),boot((622,1452,840,1700),(717,1475,52,13)),boot((845,1530,1070,1815),(950,1557,54,14)),boot((1080,1505,1305,1775),(1178,1535,54,14))]
W={}
HEAD=[(535,0),(535,330),(552,372),(600,405),(640,428),(652,462),(690,493),(762,490),(800,400),(874,330),(874,0)]
def cutout(l,poly):
    m=Image.new('L',l.size,0); ImageDraw.Draw(m).polygon([(x+M,y+M) for x,y in poly],fill=255)
    q=np.asarray(l).copy().astype(float); q[...,3]*=1-np.asarray(m.filter(ImageFilter.GaussianBlur(.8)))/255.
    return Image.fromarray(q.astype(np.uint8))
l=layer(); put(l,blanket,88,290,.715); l=under(l,(345,100,560,560),True); W['blanket']=cutout(l,HEAD)
l=layer(); put(l,scarf,478,428,.60); l=under(l,(345,100,545,560),True); W['scarf']=cutout(l,HEAD)
l=layer(); put(l,boots[1],274,728,.84); put(l,boots[0],122,735,.86); put(l,boots[3],560,752,.88); put(l,boots[2],405,766,.88); W['boots']=l
HORN=[(738,0),(753,6),(754,24),(722,160),(712,158),(668,121)]
def horn(l):
    m=Image.new('L',l.size,0); ImageDraw.Draw(m).polygon([(x+M,y+M) for x,y in HORN],fill=255)
    base=layer(); base.alpha_composite(PIP,(M,M)); q=np.asarray(l).copy().astype(float); mm=np.asarray(m.filter(ImageFilter.GaussianBlur(.8)))/255.*np.asarray(base)[...,3]/255.
    q[...,3]*=1-mm; return Image.fromarray(q.astype(np.uint8))
l=layer(); put(l,hat,515,-120,.66,-4); W['hat']=horn(l)
l=layer(); put(l,crown,500,40,.53,0); W['crown']=horn(l)

row = Image.new('RGBA', (450, 520))
for i, (l, t, r, b) in enumerate(((405, 1470, 612, 1740), (622, 1452, 840, 1700), (845, 1530, 1070, 1815), (1080, 1505, 1305, 1775))): row.alpha_composite(pic(a[t:b, l:r]), (i % 2 * 215 + 5, 270 + i // 2 * 235 - (b - t)))
for name, im in {'hat': hat, 'crown': crown, 'scarf': scarf, 'blanket': blanket, 'boots': row}.items():
    im = im.crop(im.getchannel('A').point(lambda v: 255 * (v > 20)).getbbox())
    im.thumbnail((260, 260), Image.LANCZOS)
    im.save(out / 'wear' / f'{name}.webp', quality=84, method=6)
for name, l in W.items():
    box = l.getchannel('A').point(lambda v: 255 * (v > 8)).getbbox()
    l.crop(box).save(out / 'wear' / f'on-{name}.webp', quality=84, method=6)
    print(f"  {name}: [{box[0] - M}, {box[1] - M}, {box[2] - box[0]}, {box[3] - box[1]}],")
