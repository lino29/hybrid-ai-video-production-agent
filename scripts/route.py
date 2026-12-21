"""Choose a deliverable from *confirmed* capabilities, including hosted tools."""
import argparse
import json

def choose(goal='auto', *, source=False, motion=False, export=False, review=False,
           voice=False, captions=False, need_voice=True, need_captions=True):
    # A planning-only request and an editable-source request set their own ceiling.
    if goal == 'plan':
        return dict(mode='A', missing=[], preview=False)
    if goal == 'project':
        return dict(mode='B' if source else 'A',
                    missing=[] if source else ['proyek yang dapat diserahkan'], preview=False)
    checks = [('animasi 3D', motion), ('ekspor MP4', export), ('pemeriksaan video', review),
              ('narasi suara', voice or not need_voice), ('takarir', captions or not need_captions)]
    gaps = [key for key, ok in checks if not ok]
    preview = motion and export and review and bool(gaps)
    return dict(mode=('C' if not gaps else 'B' if source else 'A'), missing=gaps, preview=preview)

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--goal', choices=['auto', 'plan', 'project', 'mp4'], default='auto')
    for name in ('source','motion','export','review','voice','captions'):
        parser.add_argument('--'+name, action='store_true', help='Confirmed '+name+' capability')
    parser.add_argument('--no-voice', action='store_false', dest='need_voice', help='Voice not requested or waived')
    parser.add_argument('--no-captions', action='store_false', dest='need_captions', help='Captions not required')
    print(json.dumps(choose(**vars(parser.parse_args())), ensure_ascii=False))
