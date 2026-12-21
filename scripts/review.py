"""Susun daftar bingkai dan periksa bukti yang diisi peninjau. Tidak membaca piksel."""
import argparse
import json
import math
import shutil
from pathlib import Path

def plan(fps, seconds, moments):
    if not all(math.isfinite(v) and v > 0 for v in [fps, seconds]) or not moments:
        raise ValueError("Periksa FPS, durasi dan waktu objek")
    last = round(fps * seconds) - 1
    if last < 0 or not all(math.isfinite(t) and 0 <= t < seconds for t in moments):
        raise ValueError("Waktu di luar video")
    return sorted({max(0,min(last,min(last,math.floor(t*fps+0.5))+i)) for t in moments for i in [-1,0,1]})

def review(data):
    missing=[]
    for name in ['bentuk','sambungan','kamera','sinkronisasi','label','pengulangan']:
        item=data.get(name,{})
        if not isinstance(item,dict) or item.get('status')!='lulus' or not isinstance(item.get('bukti'),str) or len(item['bukti'].strip())<16:
            missing.append(name)
    return missing

def main():
    p=argparse.ArgumentParser()
    sub=p.add_subparsers(dest='action',required=True)
    q=sub.add_parser('frames')
    q.add_argument('fps',type=float)
    q.add_argument('seconds',type=float)
    q.add_argument('moments',type=float,nargs='+')
    sub.add_parser('check').add_argument('report',type=Path)
    sub.add_parser('tools')
    args=p.parse_args()
    try:
        if args.action=='frames':
            print(json.dumps(plan(args.fps,args.seconds,args.moments)))
        elif args.action=='tools':
            print(json.dumps({name:bool(shutil.which(name)) for name in ('node','npm','ffmpeg','ffprobe','blender')},indent=2))
        else:
            missing=review(json.loads(args.report.read_text(encoding='utf-8')))
            print('Lengkapi atau revisi ' + ', '.join(missing) if missing else 'Catatan peninjau lengkap. Pemeriksaan isi gambar tetap dilakukan oleh peninjau.')
            return int(bool(missing))
    except (OSError,ValueError,AttributeError) as e:
        p.error(str(e))
    return 0

if __name__=='__main__':
    raise SystemExit(main())
