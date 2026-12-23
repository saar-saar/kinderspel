# Zet een stemfragment in een spel, of vervang er een.
#   python3 bron/zet_clip.py sommen.html "w|plus" nieuw.mp3 [nog een sleutel en bestand ...]
#   python3 bron/zet_clip.py clips-nl.js "n|Rood" rood.mp3
# Het mp3-bestand gaat naar audio/<spel>/<vingerafdruk>.mp3 en de sleutel in CLIPS wijst ernaar.
# Een veranderd fragment krijgt dus vanzelf een nieuwe naam: telefoons met een oude versie in hun geheugen halen het nieuwe op.
# Ongebruikte mp3's ruim je op met: python3 bron/zet_clip.py --opruimen
import sys, re, json, hashlib, os, shutil, glob
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
SPELLEN = ["index.html","avontuur.html","gevoel.html","klok.html","koken.html","lezen.html","natuur.html","ruimte.html","sommen.html","vogels.html","clips-nl.js"]
PATROON = r'(const CLIPS\s*=\s*|window\.CLIPS_NL\s*=\s*)\{'

def lees(f):
    s = open(f, encoding="utf-8").read()
    m = re.search(PATROON, s)
    d, eind = json.JSONDecoder().raw_decode(s, m.end() - 1)
    return s, m.end() - 1, eind, d

def opruimen():
    gebruikt = set()
    for f in SPELLEN:
        gebruikt |= {f"audio/{v}.mp3" for v in lees(f)[3].values()}
    weg = [p for p in glob.glob("audio/*/*.mp3") if p not in gebruikt]
    for p in weg: os.remove(p)
    print(f"{len(weg)} ongebruikte mp3's verwijderd")

if sys.argv[1:] == ["--opruimen"]:
    opruimen(); sys.exit()
f, rest = sys.argv[1], sys.argv[2:]
assert len(rest) % 2 == 0 and rest, "geef paren: sleutel bestand.mp3"
s, begin, eind, d = lees(f)
map_ = "nl" if f == "clips-nl.js" else f.removesuffix(".html")
for k, mp3 in zip(rest[::2], rest[1::2]):
    h = hashlib.sha1(open(mp3, "rb").read()).hexdigest()[:10]
    os.makedirs(f"audio/{map_}", exist_ok=True)
    shutil.copyfile(mp3, f"audio/{map_}/{h}.mp3")
    print(("vervangen " if k in d else "nieuw     ") + f"{k} -> audio/{map_}/{h}.mp3")
    d[k] = f"{map_}/{h}"
js = json.dumps(d, ensure_ascii=False, separators=(",", ":")).replace('","', '",\n"')
open(f, "w", encoding="utf-8").write(s[:begin] + js + s[eind:])
