import json, os, urllib.request, urllib.parse
UA = {"User-Agent": "VinVinKidsGame/1.0 (https://hasan4435-ui.github.io/Vinvin/; educational, non-commercial)"}
def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
os.makedirs("media_raw", exist_ok=True)
meta = {}
# BigSoundBank CC0 sounds
for name, sid in [("horoz", "0283"), ("esek", "1550")]:
    try:
        open(f"media_raw/snd_{name}_bsb.mp3", "wb").write(get(f"https://bigsoundbank.com/UPLOAD/mp3/{sid}.mp3"))
        meta[f"snd_{name}_bsb.mp3"] = {"source": f"BigSoundBank s{sid}", "license": "CC0"}
    except Exception as e:
        print("fail", name, e)
API = "https://commons.wikimedia.org/w/api.php"
def search(q, n, width=None):
    p = {"action": "query", "format": "json", "generator": "search", "gsrsearch": q, "gsrnamespace": "6",
         "gsrlimit": str(n), "prop": "imageinfo", "iiprop": "url|extmetadata|mime|size"}
    if width: p["iiurlwidth"] = str(width)
    d = json.loads(get(API + "?" + urllib.parse.urlencode(p)))
    return list(d.get("query", {}).get("pages", {}).values())
def lic(ii):
    em = ii.get("extmetadata", {})
    g = lambda k: (em.get(k, {}) or {}).get("value", "")
    return {"license": g("LicenseShortName"), "artist": g("Artist")[:200], "credit": g("Credit")[:200]}
IMG = {"aslan": "Panthera leo male", "horoz": "rooster Gallus gallus domesticus", "esek": "Equus asinus donkey",
       "maymun": "Macaca monkey", "fil": "Loxodonta africana elephant", "kurt": "Canis lupus wolf",
       "deve": "Camelus dromedarius camel", "at": "Equus ferus caballus horse"}
for name, q in IMG.items():
    try:
        pages = search(f"incategory:Quality_images filetype:bitmap {q}", 6, 640)
        for i, pg in enumerate(pages):
            ii = pg["imageinfo"][0]
            fn = f"img_{name}_{i}.jpg"
            open("media_raw/" + fn, "wb").write(get(ii.get("thumburl") or ii["url"]))
            meta[fn] = {"title": pg["title"], "page": ii.get("descriptionurl"), **lic(ii)}
    except Exception as e:
        print("fail img", name, e)
AUD = {"fil": "elephant trumpet", "kurt": "wolf howl", "deve": "camel", "aslan": "lion roar", "maymun": "monkey"}
for name, q in AUD.items():
    try:
        pages = search(f"filetype:audio {q}", 6)
        for i, pg in enumerate(pages):
            ii = pg["imageinfo"][0]
            if ii.get("size", 0) > 8_000_000: continue
            ext = ii["url"].rsplit(".", 1)[-1].lower()
            fn = f"snd_{name}_{i}.{ext}"
            open("media_raw/" + fn, "wb").write(get(ii["url"]))
            meta[fn] = {"title": pg["title"], "page": ii.get("descriptionurl"), **lic(ii)}
    except Exception as e:
        print("fail aud", name, e)
json.dump(meta, open("media_raw/meta.json", "w"), ensure_ascii=False, indent=1)
print(len(meta), "files")
