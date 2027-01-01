s=open('shell.html').read()
for k,f in [('/*ASTRO*/','astro.js'),('/*INTERP*/','interp.js'),('/*EXTRAS*/','extras.js'),('/*NAVEGADOR*/','navegador.js'),('/*APP*/','app.js'),('/*PERSONAL*/','personal.js'),('/*DIARY*/','diary.js'),('/*INTERESTS*/','interests.js'),('/*SHELF*/','shelf.js'),('/*MORE*/','more.js'),('/*FAMILY*/','family.js'),('/*LIGACAO*/','ligacao.js'),('/*CYCLE*/','cycle.js'),('/*INSIGHTS*/','insights.js'),('/*DISCOVER*/','discover.js'),('/*TAROT*/','tarot.js'),('/*STUDIO*/','studio.js'),('/*DESAFIOS*/','desafios.js'),('/*ADVENTO*/','advento.js'),('/*FESTAS*/','festas.js'),('/*PARABENS*/','parabens.js'),('/*RITUAIS*/','rituais.js'),('/*FRASCO*/','frasco.js'),('/*BOLO*/','bolo.js'),('/*AMANHA*/','amanha.js'),('/*SURPRESAS*/','surpresas.js'),('/*RITUAL*/','ritual.js'),('/*WEEK*/','week.js'),('/*SOUL*/','soul.js'),('/*UI*/','ui.js')]: s=s.replace(k,(open('qrcode.min.js').read()+'\n' if f=='soul.js' else '')+open(f).read())
open('index.html','w').write(s)

import subprocess, sys
r = subprocess.run(['node', '-e', "const s=require('fs').readFileSync('index.html','utf8');const m=[...s.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)];new Function(m[0][1]);console.log('syntax ok')"], capture_output=True, text=True)
if r.returncode != 0: print('ERRO DE SINTAXE:', r.stderr[-500:]); sys.exit(1)
print(r.stdout.strip())
# cada módulo também é verificado sozinho (a verificação acima só vê o primeiro <script>)
mods = ['astro.js','interp.js','extras.js','navegador.js','app.js','personal.js','diary.js','interests.js','shelf.js','more.js','family.js','ligacao.js','cycle.js','insights.js','discover.js','tarot.js','studio.js','desafios.js','advento.js','festas.js','parabens.js','rituais.js','frasco.js','bolo.js','amanha.js','surpresas.js','ritual.js','week.js','soul.js','ui.js']
for f in mods:
    r = subprocess.run(['node', '--check', f], capture_output=True, text=True)
    if r.returncode != 0: print('ERRO DE SINTAXE em', f, r.stderr[-400:]); sys.exit(1)
print('módulos ok')
