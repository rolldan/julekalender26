#!/usr/bin/env python3
"""Lager HTML-sider av Markdown-filene i denne mappen.

Kjør etter at en .md-fil er endret:  pip install markdown && python3 dokumenter/lag-html.py
HTML-filene sjekkes inn, slik at nettsiden fortsatt fungerer uten byggesteg.
"""
import html
import pathlib
import re

import markdown

MAPPE = pathlib.Path(__file__).parent

MAL = """<!doctype html>
<html lang="nb">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{tittel} – Julekalender 2026</title>
  <link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="dokument.css">
</head>
<body>
  <nav class="sti"><a href="../index.html">&larr; Til julekalenderen</a> · <a href="index.html">Dokumenter</a> · <a href="{md}">Last ned som Markdown</a></nav>
  <main class="dokument">
{innhold}
  </main>
</body>
</html>
"""


def tittel_fra(md_tekst):
    for linje in md_tekst.splitlines():
        if linje.startswith("# "):
            return html.escape("".join(c for c in linje[2:] if c.isalnum() or c in " –!.,:()«»-").strip())
    return "Dokument"


for md_fil in sorted(MAPPE.glob("*.md")):
    tekst = md_fil.read_text(encoding="utf-8")
    innhold = markdown.markdown(tekst, extensions=["tables"])
    innhold = re.sub(r'<a href="http', '<a rel="noopener" href="http', innhold)
    side = MAL.format(tittel=tittel_fra(tekst), md=md_fil.name, innhold=innhold)
    md_fil.with_suffix(".html").write_text(side, encoding="utf-8")
    print("Skrev", md_fil.with_suffix(".html").name)
