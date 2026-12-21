"""Check a local MP4 against the brief with ffprobe and a full FFmpeg decode."""
import argparse
import json
from fractions import Fraction
import math
from pathlib import Path
import subprocess
import sys

def run(cmd):
    result = subprocess.run(cmd, capture_output=True, text=True, errors='replace', check=True)
    if result.stderr.strip():
        raise ValueError(result.stderr[:500])
    return result.stdout

def verify(args):
    path = str(args.video.resolve(strict=True))
    probe = json.loads(run(['ffprobe', '-v','error','-of','json','-show_format','-show_streams',path]))
    streams = probe['streams']
    video = next((s for s in streams if s['codec_type']=='video' and not s.get('disposition',{}).get('attached_pic')),None)
    if not video:
        raise ValueError('Tidak ada aliran video')
    audio = [s for s in streams if s['codec_type']=='audio']
    fmt = probe['format']
    issues = []
    brand = fmt.get('tags',{}).get('major_brand','').strip()
    if 'mp4' not in fmt['format_name'].split(',') or brand in ('qt','3gp4','3gp5') or args.video.suffix.lower() != '.mp4':
        issues.append('Periksa kontainer MP4')
    duration = float(video.get('duration') or fmt['duration'])
    if not math.isfinite(duration) or duration <= 0 or abs(duration-args.seconds)>args.tolerance:
        issues.append('Durasi video di luar sasaran')
    if args.fps is not None and abs(float(Fraction(video['avg_frame_rate']))-args.fps)>0.01:
        issues.append('FPS tidak sesuai')
    width, height = video['width'], video['height']
    if (width,height) != (args.width,args.height):
        issues.append('Ukuran bingkai tidak sesuai')
    if any(int(item.get('rotation',0)) % 360 for item in video.get('side_data_list',[])):
        issues.append('Periksa rotasi tampilan')
    if not audio and not args.no_audio:
        issues.append('Audio tidak ditemukan')
    if abs(float(fmt['duration'])-duration)>args.tolerance:
        issues.append('Durasi berkas dan gambar berbeda')
    run(['ffmpeg','-v','error','-xerror','-nostdin','-i',path,'-map','0:v:0','-map','0:a?', '-f','null','-'])
    return dict(width=width,height=height,seconds=duration,fps=video.get('avg_frame_rate'),
                codec=video['codec_name'],audio=[a['codec_name'] for a in audio],issues=issues)

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('video', type=Path)
    for name, kind in [('seconds',float),('width',int),('height',int)]:
        parser.add_argument('--'+name,type=kind,required=True)
    parser.add_argument('--fps',type=float,help='FPS sasaran')
    parser.add_argument('--tolerance', type=float, default=0.5)
    parser.add_argument('--no-audio',action='store_true',help='Permit a silent file')
    args = parser.parse_args()
    if not math.isfinite(args.seconds) or args.seconds<=0 or args.tolerance<0 or not math.isfinite(args.tolerance) or (args.fps is not None and not (0<args.fps<math.inf)):
        parser.error('Waktu, toleransi atau fps tidak valid')
    try:
        report = verify(args)
        print(json.dumps(report,ensure_ascii=False))
        sys.exit(int(bool(report['issues'])))
    except (ZeroDivisionError,ValueError,KeyError,OSError,subprocess.CalledProcessError) as exc:
        print('Pemeriksaan gagal.',str(exc),getattr(exc,'stderr','')[:500],file=sys.stderr)
        sys.exit(2)
