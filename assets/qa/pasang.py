"""Pasang pengaman pada SALINAN proyek dengan render.mjs gaya template."""
from pathlib import Path
from shutil import copyfile
import sys
src=Path(__file__).resolve().parent
project=Path(sys.argv[1] if len(sys.argv)>1 else '.').resolve()
target=project/'render.mjs'
text=target.read_text(encoding='utf8')
mark="run(['periksa.mjs',"
hook="if(mode==='final')run(['qa/kontrol.mjs','final']);"
if text.count(mark)!=1 or "const run=" not in text or hook in text:
    raise SystemExit('Struktur berbeda atau sudah terpasang. Periksa pemanggilan kontrol sebelum CLI final.')
qa=project/'qa'
qa.mkdir(exist_ok=True)
lock=qa/'kontrol.mjs'
if lock.exists() or (qa/'klip.mjs').exists(): raise SystemExit('qa/kontrol.mjs sudah ada. Jangan timpa.')
backup=project/'render.mjs.sebelum-qa'
with backup.open('xb') as f: f.write(target.read_bytes())
copyfile(src/'kontrol.mjs',lock)
copyfile(src/'klip.mjs',qa/'klip.mjs')
target.write_text(text.replace(mark,hook+'\n'+mark),encoding='utf8')
print('Pengaman aktif di render.mjs. Lengkapi qa/plan.json dan qa/sample.mjs. Pratinjau tetap tersedia.')
