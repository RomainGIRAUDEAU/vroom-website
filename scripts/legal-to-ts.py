"""Convertit le texte des PDF juridiques (avocat de Vroom) en contenu structuré pour le site.

Usage :
    python3 scripts/legal-to-ts.py <pdf> <nom-export> > lib/legal/<fichier>.ts

Extrait le texte du PDF (pypdf, mode « layout »), retire le filigrane « Projet » et
les numéros de page, puis découpe en titres (h2 / h3), paragraphes et listes.
Le résultat est à relire : les corrections propres à chaque document sont dans FIXES.
"""

import json
import re
import sys

import pypdf

# Corrections ciblées du texte extrait, avant découpage (clé : nom de l'export).
FIXES = {
    "POLITIQUE": [
        # titre d'article coupé par un saut de page
        ("ARTICLE 10 : CONDITIONS DE MODIFICATION DE LA POLITIQUE DE\n\nCONFIDENTIALITÉ",
         "ARTICLE 10 : CONDITIONS DE MODIFICATION DE LA POLITIQUE DE CONFIDENTIALITÉ"),
        ("3.1.4. Finalités spécifiques aux données personnelles des Professionnels collectées\npar VROOM",
         "3.1.4. Finalités spécifiques aux données personnelles des Professionnels collectées par VROOM"),
        # puce perdue à l'extraction
        ("\nle stockage des données : seules", "\n - le stockage des données : seules"),
        ("3.3.4 : Durée", "3.3.4. Durée"),
        ("Bleriot", "Blériot"),
        ("les traitement de", "les traitements de"),
        ("Profesionnel", "Professionnel"),
    ],
    "CGU": [],
}

# Corrections après découpage (texte d'un bloc ou d'une puce, remplacé en entier).
BLOCK_FIXES = {
    "POLITIQUE": {},
    "CGU": {
        "CM2C Centre de la Médiation de la Consommation de Conciliateurs de Justice 14 rue Saint Jean 75017 Paris":
            "CM2C, Centre de la Médiation de la Consommation de Conciliateurs de Justice, 14 rue Saint Jean, 75017 Paris",
        "SAS MÉDIATION 222 chemin de la bergerie 01800 Saint Jean de Niost":
            "SAS MÉDIATION, 222 chemin de la Bergerie, 01800 Saint-Jean-de-Niost",
    },
}

DROP_PREFIX = {
    "POLITIQUE": ["POLITIQUE DE CONFIDENTIALITÉ", "Site internet https://vroompro.app"],
    "CGU": ["CONDITIONS GÉNÉRALES", "D’UTILISATION", "Version du date"],
}

H2 = re.compile(r"^(ARTICLE \d+\b.*|PRÉAMBULE)$")
H3 = re.compile(r"^(Article \d+\.\d+ ?:.*|\d+\.\d+(\.\d+)*\.? .*)$")
UPPER_LINE = re.compile(r"^[A-ZÀ-ÖØ-Þ0-9 '’:,.\-]+$")


def extract(pdf: str) -> str:
    pages = [p.extract_text(extraction_mode="layout") for p in pypdf.PdfReader(pdf).pages]
    t = "\n".join(pages)
    t = t.replace("Projet", "")
    t = re.sub(r"[ \t]+", " ", t)
    t = re.sub(r"(?m)^ *\d{1,2} *$", "", t)  # numéros de page
    t = re.sub(r"(?m) +$", "", t)
    t = re.sub(r"\n\s*\n+", "\n\n", t)
    return t


def parse(text: str, name: str):
    for a, b in FIXES[name]:
        if a not in text:
            sys.exit(f"correction introuvable : {a[:50]!r}")
        text = text.replace(a, b)
    lines = text.split("\n")
    blocks: list[dict] = []
    cur = None  # bloc en cours : p ou ul

    def close():
        nonlocal cur
        if cur:
            blocks.append(cur)
        cur = None

    i = 0
    while i < len(lines):
        raw = lines[i]
        s = raw.strip()
        i += 1
        if not s:
            close()
            continue
        if any(s.startswith(d) for d in DROP_PREFIX[name]) and not blocks:
            continue
        if H2.match(s):
            close()
            while i < len(lines) and lines[i].strip() and UPPER_LINE.match(lines[i].strip()):
                s += " " + lines[i].strip()
                i += 1
            blocks.append({"t": "h2", "x": s})
            continue
        if H3.match(s) and not raw.startswith(" "):
            close()
            blocks.append({"t": "h3", "x": s})
            continue
        if re.match(r"^ ?-\s", raw):
            item = re.sub(r"^-\s*", "", s)
            if cur and cur["t"] == "ul":
                cur["items"].append(item)
            else:
                close()
                cur = {"t": "ul", "items": [item]}
            continue
        if cur and cur["t"] == "ul" and (raw.startswith(" ") or not re.search(r"[.:;]$", cur["items"][-1])):
            cur["items"][-1] += " " + s
            continue
        # ligne de paragraphe
        if cur and cur["t"] == "p" and not (re.search(r"[.:;]$", cur["x"]) and s[0].isupper()):
            cur["x"] += " " + s
        else:
            close()
            cur = {"t": "p", "x": s}
    close()
    # paragraphe coupé par un saut de page : il reprend en minuscule
    merged: list[dict] = []
    for b in blocks:
        prev = merged[-1] if merged else None
        if b["t"] == "p" and b["x"][0].islower() and prev and prev["t"] in ("p", "ul"):
            if prev["t"] == "p":
                prev["x"] += " " + b["x"]
            else:
                prev["items"][-1] += " " + b["x"]
            continue
        merged.append(b)
    fixes = dict(BLOCK_FIXES[name])
    for b in merged:
        if b["t"] == "ul":
            b["items"] = [fixes.pop(it, it) for it in b["items"]]
        else:
            b["x"] = fixes.pop(b["x"], b["x"])
    if fixes:
        sys.exit(f"corrections non appliquées : {list(fixes)}")
    # deux listes consécutives (coupées par une ligne vide) : on les fusionne
    out: list[dict] = []
    for b in merged:
        if b["t"] == "ul" and out and out[-1]["t"] == "ul":
            out[-1]["items"] += b["items"]
        else:
            out.append(b)
    return out


def main():
    pdf, name = sys.argv[1], sys.argv[2]
    blocks = parse(extract(pdf), name)
    print("// Généré par scripts/legal-to-ts.py depuis le PDF de l'avocat. Relu à la main.")
    print('import type { LegalBlock } from "./types";\n')
    print(f"export const {name}: LegalBlock[] = {json.dumps(blocks, ensure_ascii=False, indent=2)};")


if __name__ == "__main__":
    main()
