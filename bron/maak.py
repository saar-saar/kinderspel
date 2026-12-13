# Bouwt een spel uit een sjabloon + teksten, met stemfragmenten van Piper.
#   python3 maak.py sjabloon.html teksten.json uit.html [oud.html]
# teksten.json: {sleutel: "zin", ...}; waarden die geen tekst zijn (lijsten, objecten) gaan mee als gegevens.
# Met oud.html worden fragmenten van zinnen die niet veranderd zijn hergebruikt; alleen nieuwe zinnen worden ingesproken.
# Het sjabloon bevat /*CLIPS*/ en /*TEKST*/ op de plekken waar de gegevens komen.
import sys, json, re, os, base64, subprocess, tempfile, shutil
from concurrent.futures import ThreadPoolExecutor
PIPER = os.environ.get("PIPER", "/home/claude/piper")
sjabloon, tekstbestand, uit = sys.argv[1:4]
oud = sys.argv[4] if len(sys.argv) > 4 else None
T = json.load(open(tekstbestand, encoding="utf-8"))
zinnen = {k: v for k, v in T.items() if isinstance(v, str)}
cache = {}
if oud and os.path.exists(oud):
    h = open(oud, encoding="utf-8").read()
    oc = json.loads(re.search(r'const CLIPS = (\{.*?\});\n', h).group(1))
    ot = json.loads(re.search(r'const TEKST = (\{.*?\});', h).group(1))
    cache = {k: oc[k] for k in oc if k in ot and zinnen.get(k) == ot[k]}
nieuw = {k: v for k, v in zinnen.items() if k not in cache}
print(f"{len(zinnen)} zinnen, {len(cache)} hergebruikt, {len(nieuw)} nieuw")
if nieuw:
    d = tempfile.mkdtemp()
    json.dump(nieuw, open(f"{d}/jobs.json", "w", encoding="utf-8"), ensure_ascii=False)
    subprocess.run(["python3", "-W", "ignore", f"{PIPER}/psay.py", f"{PIPER}/nl-rdh-medium.onnx", f"{d}/jobs.json", f"{d}/out"], check=True)
    def enc(i):
        m = f"{d}/out/{i}.mp3"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{d}/out/{i}.wav", "-af",
            "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse",
            "-ac", "1", "-ar", "16000", "-b:a", "24k", m], check=True)
        return base64.b64encode(open(m, "rb").read()).decode()
    with ThreadPoolExecutor(4) as ex:
        data = list(ex.map(enc, range(len(nieuw))))
    cache.update(dict(zip(nieuw, data)))
    shutil.rmtree(d)
clips = {k: cache[k] for k in zinnen}
h = open(sjabloon, encoding="utf-8").read()
for k, v in [("CLIPS", clips), ("TEKST", T)]:
    assert f"/*{k}*/" in h, k
    h = h.replace(f"/*{k}*/", json.dumps(v, ensure_ascii=False), 1)
open(uit, "w", encoding="utf-8").write(h)
print(uit, len(h) // 1024, "KB")
