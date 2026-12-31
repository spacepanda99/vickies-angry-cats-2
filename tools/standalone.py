"""Package the local game's assets in one portable HTML file."""
import base64
import json
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parents[1]

def data(file, kind):
    return 'data:' + kind + ';base64,' + base64.b64encode(file.read_bytes()).decode()

html = (root/'index.html').read_text()
html = html.replace('<link rel="manifest" href="manifest.json">', '')
html = html.replace('href="icon-192.png"', 'href="'+data(root/'icon-192.png','image/png')+'"')
css = (root/'fonts/fonts.css').read_text()
for font in (root/'fonts').glob('*.woff2'):
    css = css.replace(font.name, data(font, 'font/woff2'))
html = html.replace('<link rel="stylesheet" href="fonts/fonts.css">','<style>'+css+'</style>')
audio = {str(f.relative_to(root)):data(f,'audio/ogg') for folder in (root,root/'sounds') for f in folder.glob('*.ogg')}
def inline_script(m):
    if m[1]=='updates.js': return ''
    js = (root/m[1]).read_text()
    if m[1]=='game.js':
        js = js.replace('fetch(url)', 'fetch(embeddedAudio[url])').replace('fetch(MUSIC[name].url)','fetch(embeddedAudio[MUSIC[name].url])')
        js = js.replace("'use strict';", "'use strict';\nconst embeddedAudio = "+json.dumps(audio)+";",1)
    return '<script>\n'+js+'\n</script>'
html = re.sub(r'<script src="([\w.]+)(?:\?v=\d+)?"></script>',inline_script,html)
pathlib.Path(sys.argv[1]).write_text(html)
