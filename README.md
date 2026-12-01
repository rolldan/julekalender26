# julekalender26

En interaktiv julekalender for desember 2026 med 24 luker om **Google Gemini** og **NotebookLM**. Den er laget for lærere og elever i videregående skole. Hver luke har en *oppdagelse*, et *tips* og en *utfordring*.

Kalenderen er inspirert av [«Skapa en interaktiv julkalender med Gemini Notebook»](https://pedagog.malmo.se/bloggposter/skapa-en-interaktiv-julkalender-med-gemini-notebook/) av Martina Soomro, Pedagog Malmö.

## Norske oversettelser av dokumentene fra Pedagog Malmö

Mappen `dokumenter/` inneholder norske oversettelser av de to Google-dokumentene som blogginnlegget lenker til:

- `dokumenter/24-dager-med-gemini.md` – innholdet i alle 24 lukene ([original](https://docs.google.com/document/d/1gJgJe_r5upEI99aduN2Rdn-vfJCESZ7I2otc341XV1w/copy?tab=t.0))
- `dokumenter/prompt-julekalender.md` – manual og prompt for å lage kalenderen i Gemini Notebook ([original](https://docs.google.com/document/d/1tFkieIiL01ym--oJ74rLWcGbD9Pg9rfcV3EeFSbbtwI/copy?tab=t.0))

Markdown-filene kan lastes opp direkte som kilde i Gemini Notebook eller NotebookLM. HTML-versjonene (lenket fra kalenderen) lages med `python3 dokumenter/lag-html.py` (krever `pip install markdown`) og sjekkes inn, så nettsiden trenger fortsatt ikke noe byggesteg.

**Lisens:** Verken dokumentene eller blogginnlegget oppgir en lisens. Forfatteren deler dokumentene offentlig og oppfordrer leserne til å lage en egen kopi og bruke dem som inspirasjon eller utgangspunkt. Opphavsretten til originaltekstene tilhører Martina Soomro/Malmö stad. Oversettelsene er kreditert og lenker til originalene. Ta kontakt med Pedagog Malmö (pedagogmalmo@malmo.se) hvis du vil bruke dem på en måte som går utover dette.

Blogginnlegget lenker også til en ferdig eksempelkalender i [Google Sites](https://sites.google.com/skola.malmo.se/24-dagar-med-gemini-digital-ju/full-page-embed). Den er en Gemini-generert nettside med det samme innholdet på svensk, og er ikke oversatt her.

## Slik fungerer den

- En luke kan bare åpnes fra og med sin dato (1.–24. desember 2026). Etter jul er alle lukene åpne.
- Åpnede luker huskes i nettleseren (`localStorage`). Knappen «Nullstill åpnede luker» nederst på siden lukker dem igjen.
- I en åpen luke kan du bla med knappene «Forrige luke» og «Neste luke» eller med piltastene.
- Snøfallet og animasjonene slås av hvis operativsystemet er satt til redusert bevegelse.

## Forhåndsvisning og testing

| Adresse | Hva skjer |
| --- | --- |
| `index.html?test` | Alle lukene kan åpnes, uansett dato. |
| `index.html?dato=2026-12-10` | Kalenderen later som datoen er 10. desember 2026. |

En gul stripe øverst viser når testmodus eller forhåndsvisning er på.

## Kjør lokalt

Siden er ren HTML, CSS og JavaScript uten byggesteg. Du kan åpne `index.html` direkte i nettleseren, eller starte en enkel lokal server:

```bash
python3 -m http.server 8000
```

Gå deretter til <http://localhost:8000>.

## Publiser på GitHub Pages

1. Gå til **Settings → Pages** i repoet på GitHub.
2. Under **Build and deployment** velger du **Deploy from a branch**.
3. Velg grenen `main` og mappen `/ (root)`, og trykk **Save**.
4. Etter et minutt eller to ligger kalenderen på `https://<brukernavn>.github.io/julekalender26/`.

## Endre innholdet

Alt innholdet i lukene ligger i `js/luker.js`. Årstallet og rekkefølgen på lukene settes øverst i `js/app.js`.

## Filer

- `index.html` – selve siden
- `css/style.css` – utseende
- `js/luker.js` – innholdet i de 24 lukene
- `js/app.js` – logikk for datoer, lagring, dialog og snøfall
- `assets/favicon.svg` – ikon
- `dokumenter/` – oversatte dokumenter (Markdown og HTML), stilark og skriptet `lag-html.py`

## Bilder og rettigheter

Alle illustrasjoner (landskap, luker og ikoner) er laget for dette prosjektet med SVG og CSS. Det brukes ingen logoer eller bilder fra andre. Gemini og NotebookLM er varemerker som tilhører Google LLC, og kalenderen er ikke laget av eller tilknyttet Google.

Funksjoner og navn i KI-verktøy endres ofte, og tilgjengeligheten kan avhenge av konto og skolens innstillinger.
