"""Regenerate local QR payment images using the verified public map account.
Requires reportlab and Pillow. No network calls, no prefilled payment amount.
"""
from pathlib import Path
import re, json, base64
from PIL import Image, ImageDraw
from reportlab.graphics.barcode.qrencoder import QRCode, QRErrorCorrectLevel
ROOT=Path(__file__).resolve().parents[1]
IBAN='CZ5963630000007756470135'
ACCOUNT='7756470135/6363'
assert int(''.join(x if x.isdigit() else str(ord(x)-55) for x in IBAN[4:]+IBAN[:4]))%97==1
assert IBAN[4:8]=='6363' and IBAN[-10:]=='7756470135'
assert ACCOUNT in (ROOT/'podpora.html').read_text()
apps=re.findall(r"^\s*(\w+): \['[^']+','([^']+)'",(ROOT/'podpora.js').read_text(),re.M)
assert len(apps)==13
for key,note in apps:
    payload=f'SPD*1.0*ACC:{IBAN}*CC:CZK*MSG:{note}'
    qr=QRCode(None,QRErrorCorrectLevel.M)
    qr.addData(payload)
    qr.make()
    scale, quiet = 8, 4
    side=(qr.moduleCount+2*quiet)*scale
    im=Image.new('1',(side,side),1)
    draw=ImageDraw.Draw(im)
    for y,row in enumerate(qr.modules):
        for x,cell in enumerate(row):
            if cell:
                x0,y0=(x+quiet)*scale,(y+quiet)*scale
                draw.rectangle((x0,y0,x0+scale-1,y0+scale-1),fill=0)
    destination=ROOT/'assets'/'support'/f'{key}.png'
    im.save(destination,optimize=True)
    print(key,side,payload)

# Atomic public data snapshot consumed only upon opening the in-app dialog.
names={k:n for k,n in re.findall(r"^\s*(\w+): \['([^']+)',",(ROOT/'podpora.js').read_text(),re.M)}
manifest={"schema":1,"account":ACCOUNT,"apps":{key:{"name":names[key],"message":note,"qr":"data:image/png;base64,"+base64.b64encode((ROOT/"assets"/"support"/f"{key}.png").read_bytes()).decode()} for key,note in apps}}
(ROOT/"support-data.json").write_text(json.dumps(manifest,ensure_ascii=False,separators=(",",":"))+"\n")
