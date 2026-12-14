"""Fetch the latest News and Articles & Reviews from ipc2u.com.

Writes data/ipc2u.json, which the homepage shows in the "IPC2U news" section.
Runs daily via .github/workflows/ipc2u-feed.yml; can also be run by hand:
    python scripts/fetch_ipc2u.py
Only titles, dates, preview images and links are stored; every card links
back to the full text on ipc2u.com.
"""
import html
import json
import re
import sys
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

BASE = "https://ipc2u.com"
LIMIT = 8
OUT = Path(__file__).resolve().parent.parent / "data" / "ipc2u.json"
UA = "Mozilla/5.0 (compatible; DigikernSiteBot/1.0; +https://digikern.com)"


def get(path):
    req = urllib.request.Request(BASE + path, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8", "ignore")


def vue_block(page, cls):
    m = re.search(r'class="' + cls + r'[^"]*" data-vue=\'(.*?)\'', page, re.S)
    if not m:
        raise ValueError("block %s not found" % cls)
    return json.loads(html.unescape(m.group(1)))


def iso(date_text):
    for fmt in ("%d %B %Y", "%d.%m.%Y", "%Y-%m-%d"):
        try:
            return datetime.strptime(date_text.strip(), fmt).date().isoformat()
        except (ValueError, AttributeError):
            pass
    return None


def image(*cands):
    for c in cands:
        if isinstance(c, dict):
            src = (c.get("webp") or {}).get("src") or c.get("originalSrc")
            if src:
                return BASE + src if src.startswith("/") else src
    return None


def item(d, tag=None):
    return {
        "title": d.get("name", "").strip(),
        "url": BASE + d["url"] if d.get("url", "").startswith("/") else d.get("url"),
        "date": iso(d.get("date", "")),
        "image": image(d.get("image"), d.get("sectionPreview"), d.get("mainPreview"), d.get("preview")),
        "tag": tag,
    }


def main():
    news = vue_block(get("/news/"), "vue-publications-list")["pagination"]["data"]
    arts = vue_block(get("/articles/"), "vue-articles-list")["pagination"]["data"]
    data = {
        "source": BASE,
        "updated": datetime.now(timezone.utc).isoformat(timespec="minutes"),
        "news": [item(n) for n in news[:LIMIT]],
        "articles": [item(a, (a.get("tag") or {}).get("name")) for a in arts[:LIMIT]],
    }
    if not data["news"] or not data["articles"]:
        sys.exit("No items parsed - keeping the old file.")
    old = json.loads(OUT.read_text("utf-8")) if OUT.exists() else {}
    if {k: old.get(k) for k in ("news", "articles")} == {k: data[k] for k in ("news", "articles")}:
        print("No changes.")
        return
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=1), "utf-8")
    print("Updated: %d news, %d articles" % (len(data["news"]), len(data["articles"])))


if __name__ == "__main__":
    main()
