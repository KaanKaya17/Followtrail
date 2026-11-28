"""Render the existing chart mark for Windows executable, window and tray."""
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFont
import json

root=Path(__file__).resolve().parents[2]
theme=json.loads((root.parent/'design/theme.json').read_text(encoding='utf-8'))
# Same brand mark as web/favicon.svg; no external artwork or network.
scale=4
image=Image.new('RGBA',(64*scale,64*scale),(0,0,0,0))
draw=ImageDraw.Draw(image)
draw.rounded_rectangle((0,0,64*scale-1,64*scale-1),radius=20*scale,fill=theme['colors']['violet'])
draw.line([(14*scale,44*scale),(29*scale,29*scale),(39*scale,37*scale),(52*scale,17*scale)],fill='white',width=4*scale,joint='curve')
draw.line([(40*scale,17*scale),(52*scale,17*scale),(52*scale,29*scale)],fill='white',width=4*scale,joint='curve')
target=root/'.cache/tray-icon.png'
target.parent.mkdir(parents=True,exist_ok=True)
image.resize((64,64),Image.Resampling.LANCZOS).save(target,format='PNG')
image.save(root/'.cache/app-icon.png',format='PNG')
image.save(root/'.cache/app-icon.ico',format='ICO',sizes=[(s,s) for s in (16,24,32,48,64,128,256)])

# Unread-notification variants of the tray mark: 1-9 and "9+". Windows has no
# tray badge API, so the main process swaps between these pre-rendered images.
BADGES=[str(n) for n in range(1,10)]+['9+']
def badge_font(size):
    # Windows build and CI machines ship Segoe UI; Arial is the fallback.
    for name in ('segoeuib.ttf','arialbd.ttf'):
        try: return ImageFont.truetype(name,size)
        except OSError: pass
    raise SystemExit('No bold system font found for tray badges.')
def badge_box(label,grow=0):
    # Bottom-right badge; the two-character pill grows leftwards.
    left=25 if len(label)==1 else 11
    return tuple(v*scale for v in (left-grow,25-grow,63+grow,63+grow))
def badge_image(label):
    badged=image.copy()
    # Knock a transparent ring around the badge so it separates from the mark
    # on both light and dark taskbars.
    ring=Image.new('L',badged.size,0)
    ImageDraw.Draw(ring).rounded_rectangle(badge_box(label,3),radius=22*scale,fill=255)
    badged.putalpha(ImageChops.subtract(badged.getchannel('A'),ring))
    canvas=ImageDraw.Draw(badged)
    canvas.rounded_rectangle(badge_box(label),radius=19*scale,fill=theme['colors']['coral'])
    font=badge_font((31 if len(label)==1 else 27)*scale)
    x0,y0,x1,y1=badge_box(label)
    ink=canvas.textbbox((0,0),label,font=font)
    canvas.text(((x0+x1-ink[0]-ink[2])/2,(y0+y1-ink[1]-ink[3])/2),label,font=font,fill='white')
    return badged.resize((64,64),Image.Resampling.LANCZOS)
for label in BADGES:
    badge_image(label).save(root/f".cache/tray-icon-badge-{label.replace('+','plus')}.png",format='PNG')
print('Tracker executable, window and tray icons rendered.')
