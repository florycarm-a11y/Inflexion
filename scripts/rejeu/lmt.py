#!/usr/bin/env python3
"""Lockheed Martin : relevé des communiqués de résultats. Ne décide rien."""
import os, re, html, json, subprocess

# Identification auprès de la SEC : jamais d'adresse dans le dépôt, voir sonde.mjs.
UA = os.environ.get("SEC_USER_AGENT", "lecteur-depots/1.0")
CIK = "936468"

def curl(u):
    return subprocess.run(["curl", "-s", "-H", "User-Agent: " + UA, u], capture_output=True, text=True).stdout

def depots():
    r = json.loads(curl("https://data.sec.gov/submissions/CIK%s.json" % CIK.zfill(10)))["filings"]["recent"]
    return sorted((r["filingDate"][i], r["accessionNumber"][i].replace("-", "")) for i in range(len(r["form"]))
                  if r["form"][i] == "8-K" and "2.02" in (r["items"][i] or "") and r["filingDate"][i] >= "2024-01-01")

def communique(accn):
    j = json.loads(curl("https://www.sec.gov/Archives/edgar/data/%s/%s/index.json" % (CIK, accn)))
    c = [(i["name"], int(i.get("size") or 0)) for i in j["directory"]["item"]
         if i["name"].lower().endswith(".htm") and not re.match(r"R\d", i["name"]) and "index" not in i["name"]]
    return max(c, key=lambda t: t[1])[0]

def tableaux(h):
    t = re.sub(r"<(script|style)[\s\S]*?</\1>", "", h)
    t = re.sub(r"</tr>", "\n", t, flags=re.I)
    t = re.sub(r"</t[dh]>", "\t", t, flags=re.I)
    t = html.unescape(re.sub(r"<[^>]+>", "", t))
    return [re.sub(r"\t+", "\t", re.sub(r"\s*\t\s*", "\t", re.sub(r"[^\S\t]+", " ", l))).strip() for l in t.split("\n")]

def premiere(T, motif, apres=0):
    """Première ligne de tableau qui commence par le motif, à partir du rang `apres`."""
    for i in range(apres, len(T)):
        if re.match(motif, T[i]):
            return i, T[i][:110]
    return None, None

if __name__ == "__main__":
    for date, accn in depots():
        doc = communique(accn)
        h = curl("https://www.sec.gov/Archives/edgar/data/%s/%s/%s" % (CIK, accn, doc))
        T = tableaux(h)
        plat = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"<(script|style)[\s\S]*?</\1>", "", h))))
        print("%s %s/%s" % (date, accn, doc))
        # Libellés stables sur toute la série (« net sales » devient « sales » en 2025).
        # Marge brute imprimée : coût des ventes = ventes − « Gross profit ».
        for motif in (r"Total (net )?sales\t", r"Gross profit\t", r"Total consolidated operating profit\t",
                      r"Space\t", r"Total backlog\t"):
            print("   ", premiere(T, motif)[1])
        for l in T:
            if re.match(r"(Net s|S)ales\t~?\$[\d,.]+", l) and re.search(r"\d{2},\d{3} ?[-–]|~\$\d{2},\d{3}", l) and len(l) < 80:
                print("    prév.", l[:110])
        m = re.search(r"Lockheed Martin Reports[^•]{0,120}", plat)
        print("    titre ·", m.group(0)[:130] if m else "—")
