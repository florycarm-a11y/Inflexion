#!/usr/bin/env python3
"""Comcast : relevé des communiqués de résultats. Ne décide rien."""
import os, re, html, json, subprocess

# Identification auprès de la SEC : jamais d'adresse dans le dépôt, voir sonde.mjs.
UA = os.environ.get("SEC_USER_AGENT", "lecteur-depots/1.0")
CIK = "1166691"

def curl(u):
    return subprocess.run(["curl", "-s", "-H", "User-Agent: " + UA, u], capture_output=True, text=True).stdout

def depots():
    r = json.loads(curl("https://data.sec.gov/submissions/CIK%s.json" % CIK.zfill(10)))["filings"]["recent"]
    out = [(r["filingDate"][i], r["accessionNumber"][i].replace("-", "")) for i in range(len(r["form"]))
           if r["form"][i] == "8-K" and "2.02" in (r["items"][i] or "") and r["filingDate"][i] >= "2023-10-01"]
    return sorted(out)

def communique(accn):
    j = json.loads(curl("https://www.sec.gov/Archives/edgar/data/%s/%s/index.json" % (CIK, accn)))
    c = [(i["name"], int(i.get("size") or 0)) for i in j["directory"]["item"]
         if i["name"].lower().endswith(".htm") and not re.match(r"R\d", i["name"])]
    return max(c, key=lambda t: t[1])[0]

def tableaux(h):
    t = re.sub(r"<(script|style)[\s\S]*?</\1>", "", h)
    t = re.sub(r"</tr>", "\n", t, flags=re.I)
    t = re.sub(r"</t[dh]>", "\t", t, flags=re.I)
    t = html.unescape(re.sub(r"<[^>]+>", "", t))
    return [re.sub(r"\t+", "\t", re.sub(r"\s*\t\s*", "\t", re.sub(r"[^\S\t]+", " ", l))).strip() for l in t.split("\n")]

def nombres(l):
    out = []
    for cell in l.split("\t")[1:]:
        c = cell.strip().replace(",", "").replace("$", "").strip()
        m = re.fullmatch(r"\(?(\d+(?:\.\d+)?)\)?", c)
        if m:
            out.append(-float(m.group(1)) if c.startswith("(") else float(m.group(1)))
    return out

if __name__ == "__main__":
    for date, accn in depots():
        doc = communique(accn)
        T = tableaux(curl("https://www.sec.gov/Archives/edgar/data/%s/%s/%s" % (CIK, accn, doc)))
        print("%s %s/%s" % (date, accn, doc))
        # Compte de résultat consolidé : de « Costs and expenses » à « Operating income ».
        # Le chiffre d'affaires est la dernière ligne « Revenue » qui précède ce bloc.
        debut = next((i for i, l in enumerate(T) if re.match(r"Costs and expenses:?$", l, re.I)), None)
        if debut is None:
            print("   compte de résultat introuvable"); continue
        ca = next(l for l in reversed(T[:debut]) if re.match(r"Revenue\t", l))
        print("   CA    ", nombres(ca)[:4])
        for l in T[debut + 1:debut + 14]:
            if "\t" in l:
                print("   %-52s %s" % (l.split("\t")[0][:52], nombres(l)[:4]))
            if re.match(r"Operating income", l):
                break
        for l in T:
            if re.search(r"Customer Relationships\t", l) and len(nombres(l)) >= 2:
                print("   CLIENTS %-60s %s" % (l.split("\t")[0][:60], nombres(l)[:4]))
