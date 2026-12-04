from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math, subprocess
from pathlib import Path
W=1080; fps=30
out=Path(__file__).parent
font=ImageFont.truetype('/Library/Fonts/Outfit-Light.ttf',102)
sub=ImageFont.truetype('/Library/Fonts/Outfit-Light.ttf',50)
logo=Image.open('08_brand_assets/logos/kramaniti_mark_gold.png').convert('RGBA'); logo.thumbnail((150,150), Image.Resampling.LANCZOS)
def ease(x):
 x=max(0,min(1,x)); return x*x*(3-2*x)
base=Image.new('RGB',(W,W),(10,10,15)); pix=base.load()
for y in range(W):
 for x in range(W):
  a=max(0,1-math.sqrt(((x-100)/720)**2+((y-110)/680)**2)); pix[x,y]=(int(10+26*a),int(10+16*a),int(15+5*a))
cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1080','-r',str(fps),'-i','-','-an','-c:v','libx264','-preset','fast','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',str(out/'clarity-before-capability-v2.mp4')]
p=subprocess.Popen(cmd,stdin=subprocess.PIPE)
for n in range(300):
 t=n/fps; im=base.convert('RGBA'); layer=Image.new('RGBA',(W,W)); d=ImageDraw.Draw(layer)
 # Layers of translucent angular silhouettes move at different speeds, creating depth.
 for i in range(7):
  depth=(i+1)/7; shift=math.sin(t*.38+i*.67)*28*depth
  xx=145+i*162+shift; yy=800+i*31+math.sin(t*.26+i)*14
  d.polygon([(xx-270,1080),(xx+35,yy),(xx+255,1080)], fill=(31+i*2,30+i*2,34+i*2,120))
  d.line([(xx+35,yy),(xx+255,1080)],fill=(144,115,64,20+i*2),width=2)
 # A faint moving beam suggests a slow camera pan, without crowding the type.
 beam_x=int(650+math.sin(t*.30)*105)
 d.polygon([(beam_x,-40),(beam_x+100,-40),(beam_x-180,1080),(beam_x-320,1080)],fill=(201,168,76,7))
 # A fine line moves into focus and carries the composition.
 progress=ease((t-.35)/3.1); end=110+int(650*progress); d.line([(110,786),(end,786)],fill=(201,168,76,160),width=2); d.ellipse((end-5,781,end+5,791),fill=(230,192,100,220))
 def text(x,y,s,f,start):
  a=int(255*ease((t-start)/.9)); dy=int(24*(1-ease((t-start)/.9))); d.text((x,y+dy),s,font=f,fill=(240,240,245,a))
 text(105,265,'Clarity before',font,1.0); text(105,385,'capability.',font,1.35)
 a=int(230*ease((t-3.8)/1)); d.text((110,570),'Strategy before tools.',font=sub,fill=(201,168,76,a))
 im=Image.alpha_composite(im,layer)
 alpha=logo.getchannel('A').point(lambda v:int(v*ease((t-5)/.8))); mark=logo.copy(); mark.putalpha(alpha); im.alpha_composite(mark,(W-logo.width-75,W-logo.height-75))
 p.stdin.write(im.convert('RGB').tobytes())
p.stdin.close(); assert p.wait()==0
