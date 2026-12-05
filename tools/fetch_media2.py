import json, os, urllib.request, urllib.parse
UA = {"User-Agent": "VinVinKidsGame/1.0 (https://hasan4435-ui.github.io/Vinvin/; educational, non-commercial)"}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
API = "https://commons.wikimedia.org/w/api.php"
os.makedirs("media_raw2", exist_ok=True); meta = {}
for q in ["filetype:audio Camelus dromedarius", "filetype:audio dromedary", "filetype:audio camel grunt", "filetype:audio Camelus bactrianus", "filetype:audio Panthera leo roar"]:
    p = {"action": "query", "format": "json", "generator": "search", "gsrsearch": q, "gsrnamespace": "6", "gsrlimit": "6", "prop": "imageinfo", "iiprop": "url|extmetadata|size"}
    try:
        pages = json.loads(get(API + "?" + urllib.parse.urlencode(p))).get("query", {}).get("pages", {}).values()
    except Exception as e:
        print("fail", q, e); continue
    for pg in pages:
        ii = pg["imageinfo"][0]
        if ii.get("size", 0) > 8_000_000: continue
        url = ii["url"].split("?")[0]; ext = url.rsplit(".", 1)[-1].lower()
        fn = "snd_" + str(abs(hash(pg["title"])) % 10**8) + "." + ext
        try: open("media_raw2/" + fn, "wb").write(get(url))
        except Exception as e: print("dl fail", e); continue
        em = ii.get("extmetadata", {}); g = lambda k: (em.get(k, {}) or {}).get("value", "")
        meta[fn] = {"q": q, "title": pg["title"], "page": ii.get("descriptionurl"), "license": g("LicenseShortName"), "artist": g("Artist")[:200]}
json.dump(meta, open("media_raw2/meta.json", "w"), ensure_ascii=False, indent=1)
