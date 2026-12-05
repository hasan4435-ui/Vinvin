import json, os, urllib.request, urllib.parse
UA = {"User-Agent": "VinVinKidsGame/1.0 (https://hasan4435-ui.github.io/Vinvin/; educational, non-commercial)"}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
API = "https://commons.wikimedia.org/w/api.php"
os.makedirs("vraw", exist_ok=True); meta = {}
Q = {"kamyon": "truck Mercedes-Benz Actros", "traktor": "tractor", "itfaiye": "fire engine", "kepce": "excavator",
     "otobus": "bus Mercedes-Benz Citaro", "ambulans": "ambulance", "araba": "Volkswagen Golf",
     "kirmizi": "red car", "mavi": "blue car", "sari": "yellow car", "yesil": "green car", "turuncu": "orange car", "mor": "purple car",
     "elma": "red apple fruit", "balya": "hay bale"}
for name, q in Q.items():
    p = {"action": "query", "format": "json", "generator": "search", "gsrsearch": f"incategory:Quality_images filetype:bitmap {q}",
         "gsrnamespace": "6", "gsrlimit": "6", "prop": "imageinfo", "iiprop": "url|extmetadata", "iiurlwidth": "640"}
    try:
        pages = list(json.loads(get(API + "?" + urllib.parse.urlencode(p))).get("query", {}).get("pages", {}).values())
    except Exception as e:
        print("fail", name, e); continue
    for i, pg in enumerate(pages):
        ii = pg["imageinfo"][0]; fn = f"{name}_{i}.jpg"
        try: open("vraw/" + fn, "wb").write(get(ii.get("thumburl") or ii["url"]))
        except Exception as e: print("dl", e); continue
        em = ii.get("extmetadata", {}); g = lambda k: (em.get(k, {}) or {}).get("value", "")
        meta[fn] = {"title": pg["title"], "page": ii.get("descriptionurl"), "license": g("LicenseShortName"), "artist": g("Artist")[:200]}
json.dump(meta, open("vraw/meta.json", "w"), ensure_ascii=False, indent=1)
