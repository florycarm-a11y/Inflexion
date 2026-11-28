#!/usr/bin/env python3
"""Northrop Grumman : relevé des communiqués de résultats. Ne décide rien."""
import os, re, html, json, subprocess

# Identification auprès de la SEC : jamais d'adresse dans le dépôt, voir sonde.mjs.
UA = os.environ.get("SEC_USER_AGENT", "lecteur-depots/1.0")
CIK = "1133421"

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

if __name__ == "__main__":
    for date, accn in depots():
        doc = communique(accn)
        h = curl("https://www.sec.gov/Archives/edgar/data/%s/%s/%s" % (CIK, accn, doc))
        T = tableaux(h)
        plat = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"<(script|style)[\s\S]*?</\1>", "", h))))
        print("%s %s/%s" % (date, accn, doc))
        # Compte de résultat consolidé : de « Product » (ventes) à « Operating income ».
        i = next((k for k, l in enumerate(T) if re.match(r"Product\t\$", l)), None)
        if i is not None:
            for l in T[i:i + 12]:
                if "\t" in l:
                    print("   ", l[:100])
                if re.match(r"Operating income\t", l):
                    break
        for motif in (r"Space Systems\t[\d,]+\t[\d,]+", r"Total backlog\t", r"Sales\t\$?[\d,]+ ?[—–-]", r"Sales\t~?\$[\d.,]+B?\t?$"):
            l = next((l for l in T if re.match(motif, l)), None)
            print("   ", l[:110] if l else None)
        for m in list(re.finditer(r"[^.•]{0,80}organic[^.•]{0,80}", plat))[:2]:
            print("    organique ·", m.group(0).strip()[:170])
