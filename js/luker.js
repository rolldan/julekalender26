// Innholdet i de 24 lukene. Hver luke har en oppdagelse, et tips og en utfordring.
// verktoy: "gemini", "notebooklm" eller "begge" (styrer merkelapp og ikon).
window.LUKER = [
  {
    dag: 1,
    verktoy: "notebooklm",
    tittel: "Hva er NotebookLM?",
    oppdagelse:
      "NotebookLM er Googles KI-verktøy som svarer ut fra kildene <em>du</em> legger inn i en notatbok – ikke fra hele internett. Svarene får nummererte kildehenvisninger, slik at du kan sjekke hvor informasjonen kommer fra.",
    tips:
      "Lag én notatbok per tema eller fag, for eksempel «Den kalde krigen» eller «Celler og arv». Da holder du kildene ryddige og svarene presise.",
    utfordring:
      "Opprett en notatbok på notebooklm.google.com, legg inn tre kilder fra et tema du underviser i eller studerer, og spør: «Hva er de tre viktigste poengene i kildene?»",
  },
  {
    dag: 2,
    verktoy: "gemini",
    tittel: "Gode spørsmål gir gode svar",
    oppdagelse:
      "Gemini svarer bedre når du gir tydelige rammer. En enkel huskeregel er <strong>rolle – oppgave – kontekst – format</strong>.",
    tips:
      "Eksempel: «Du er en erfaren norsklærer (rolle). Lag fem drøftingsspørsmål (oppgave) til en novelle vi har lest i Vg2 (kontekst). Svar som en nummerert liste med ett oppfølgingsspørsmål til hvert (format).»",
    utfordring:
      "Still det samme spørsmålet til Gemini to ganger: først kort og vagt, så med alle fire delene. Sammenlign svarene.",
  },
  {
    dag: 3,
    verktoy: "notebooklm",
    tittel: "Mange typer kilder",
    oppdagelse:
      "NotebookLM tar imot mye mer enn tekstdokumenter: PDF-er, Google Dokumenter og Presentasjoner, nettsider, YouTube-videoer (via teksting), lydfiler og tekst du limer inn.",
    tips:
      "Har du en fagvideo på YouTube med teksting? Lim inn lenken som kilde, så kan du stille spørsmål om innholdet og få henvisninger til det som blir sagt.",
    utfordring:
      "Legg til én nettside, én PDF og én YouTube-video om samme tema i en notatbok. Be NotebookLM finne likheter og forskjeller mellom kildene.",
  },
  {
    dag: 4,
    verktoy: "notebooklm",
    tittel: "Lydoversikt – en podkast om kildene dine",
    oppdagelse:
      "Med <strong>Lydoversikt</strong> (Audio Overview) lager NotebookLM en samtale mellom to KI-stemmer som oppsummerer og diskuterer kildene dine. Den kan lages på norsk.",
    tips:
      "Bruk «Tilpass» før du genererer, og skriv for eksempel: «Rett deg mot elever i Vg1, forklar fagbegrepene og bruk hverdagslige eksempler.»",
    utfordring:
      "Lag en lydoversikt av et kapittel eller en artikkel. Lytt med et kritisk øre: Hva ble forenklet? Var noe feil eller mangelfullt?",
  },
  {
    dag: 5,
    verktoy: "gemini",
    tittel: "Canvas – skriv og bygg sammen med Gemini",
    oppdagelse:
      "<strong>Canvas</strong> i Gemini åpner et eget arbeidsområde ved siden av chatten. Der kan du skrive og redigere tekster, eller la Gemini lage kode og små interaktive nettsider som du kan teste med en gang.",
    tips:
      "Marker et avsnitt i Canvas og be om endringer bare i den delen, for eksempel «gjør dette enklere å lese» eller «legg til et eksempel».",
    utfordring:
      "Be Gemini i Canvas lage en enkel interaktiv quiz med fem spørsmål om et tema fra faget ditt. Test den og be om én forbedring.",
  },
  {
    dag: 6,
    verktoy: "notebooklm",
    tittel: "Sjekk kildehenvisningene",
    oppdagelse:
      "De små tallene i svarene fra NotebookLM er klikkbare. Når du klikker, ser du nøyaktig hvilket utdrag i kilden påstanden bygger på.",
    tips:
      "Gjør det til en vane – også for elevene – å klikke på minst én henvisning per svar. Det er god kildekritikk i praksis.",
    utfordring:
      "Still et spørsmål og kontroller alle henvisningene i svaret. Står det faktisk det samme i kilden som i svaret?",
  },
  {
    dag: 7,
    verktoy: "gemini",
    tittel: "Gems – din egen spesialassistent",
    oppdagelse:
      "En <strong>Gem</strong> er en tilpasset versjon av Gemini med faste instruksjoner. Du skriver instruksjonene én gang, og slipper å gjenta dem i hver samtale.",
    tips:
      "Lag en Gem som «Skrivecoach» som aldri skriver teksten for eleven, men stiller spørsmål og gir tilbakemelding på struktur, argumentasjon og språk.",
    utfordring:
      "Lag din første Gem med en tydelig rolle, målgruppe og tre regler for hvordan den skal svare. Test den med en elevtekst uten personopplysninger.",
  },
  {
    dag: 8,
    verktoy: "notebooklm",
    tittel: "Tankekart som gir oversikt",
    oppdagelse:
      "NotebookLM kan lage et interaktivt <strong>tankekart</strong> over hovedtemaene i kildene. Du kan klikke deg inn på grenene og få forklaringer.",
    tips:
      "Bruk tankekartet i starten av et nytt emne, slik at elevene ser sammenhengene før de går i dybden.",
    utfordring:
      "Lag et tankekart fra kildene i en notatbok. Finnes det et viktig tema som mangler? Hva sier det om kildeutvalget?",
  },
  {
    dag: 9,
    verktoy: "begge",
    tittel: "Personvern først",
    oppdagelse:
      "Bruk skolens konto (Google Workspace for Education) når skolen har godkjent verktøyene. Da gjelder avtalen skolen har med Google, og ikke vilkårene for private kontoer.",
    tips:
      "Ikke last opp personopplysninger om elever, som navn, karakterer eller helseopplysninger. Anonymiser elevtekster før du bruker dem som eksempler.",
    utfordring:
      "Finn ut hvilke retningslinjer for KI som gjelder på din skole eller i din fylkeskommune. Snakk med elevene om hva de bør og ikke bør dele med en KI-tjeneste.",
  },
  {
    dag: 10,
    verktoy: "gemini",
    tittel: "Deep Research – grundig research med kilder",
    oppdagelse:
      "<strong>Deep Research</strong> lar Gemini lage en plan, søke gjennom mange nettsider og skrive en lengre rapport med kildeliste. Du kan justere planen før den starter.",
    tips:
      "Rapporten er et utgangspunkt, ikke en fasit. Åpne et utvalg av kildene og vurder om de er troverdige og oppdaterte.",
    utfordring:
      "Kjør en Deep Research om et tema du kjenner godt. Finn én styrke og én svakhet ved rapporten.",
  },
  {
    dag: 11,
    verktoy: "notebooklm",
    tittel: "Studieguider og rapporter",
    oppdagelse:
      "Under <strong>Rapporter</strong> i Studio-panelet kan NotebookLM lage blant annet sammendrag, studieguider med spørsmål og ordlister, og ofte stilte spørsmål – alt basert på kildene dine.",
    tips:
      "En studieguide med ordliste er gull før en prøve. La elevene selv vurdere om forklaringene er gode nok, og forbedre dem.",
    utfordring:
      "Lag en studieguide fra et kapittel og bruk spørsmålene som utgangspunkt for en samtale i klassen.",
  },
  {
    dag: 12,
    verktoy: "notebooklm",
    tittel: "Flashkort og quiz",
    oppdagelse:
      "NotebookLM kan lage <strong>flashkort</strong> og <strong>quizer</strong> fra kildene dine. Det passer godt til repetisjon og selvtesting.",
    tips:
      "Gi instruksjoner før du genererer, for eksempel antall spørsmål, vanskelighetsgrad og hvilke deler av kildene den skal fokusere på.",
    utfordring:
      "Lag ti flashkort om fagbegreper fra et tema. Hvor mange klarer du – eller klassen – på første forsøk?",
  },
  {
    dag: 13,
    verktoy: "gemini",
    tittel: "Gemini i Dokumenter, Gmail og Presentasjoner",
    oppdagelse:
      "Hvis skolen har slått det på, finnes Gemini også i et sidepanel i Google Dokumenter, Gmail, Presentasjoner og Disk. Der kan den oppsummere, skrive utkast og finne informasjon i filene dine.",
    tips:
      "Be Gemini i Dokumenter lage et utkast til en ukeplan eller et informasjonsskriv – og bruk tiden du sparer på å gjøre det personlig.",
    utfordring:
      "Åpne et langt dokument og be Gemini i sidepanelet om en oppsummering med tre punkter. Stemmer den med det du selv ville trukket fram?",
  },
  {
    dag: 14,
    verktoy: "gemini",
    tittel: "Bilder med KI – og merking",
    oppdagelse:
      "Gemini kan lage og redigere bilder ut fra en tekstbeskrivelse. Bilder laget med Googles KI får et usynlig vannmerke (SynthID) som gjør det mulig å avsløre at de er KI-generert.",
    tips:
      "Vær åpen om bruk av KI-bilder i undervisningsmateriell, og lær elevene å oppgi når et bilde er laget med KI.",
    utfordring:
      "Lag en illustrasjon til en fagtekst. Diskuter med elevene: Hva er lov, hva er etisk greit, og hvordan bør bildet merkes?",
  },
  {
    dag: 15,
    verktoy: "notebooklm",
    tittel: "Videooversikt – fortalte lysbilder",
    oppdagelse:
      "<strong>Videooversikt</strong> (Video Overview) lager en kort video med lysbilder og fortellerstemme basert på kildene i notatboken.",
    tips:
      "Bruk «Tilpass» til å bestemme fokus og målgruppe, for eksempel «forklar fotosyntesen trinn for trinn for elever som er nye i faget».",
    utfordring:
      "Lag en videooversikt og vis den i klassen. La elevene finne én ting de ville forklart annerledes.",
  },
  {
    dag: 16,
    verktoy: "begge",
    tittel: "KI kan ta feil",
    oppdagelse:
      "Språkmodeller kan «hallusinere» – det vil si lage svar som høres riktige ut, men som er feil. NotebookLM reduserer risikoen ved å holde seg til kildene, men feil kan fortsatt skje.",
    tips:
      "Lær bort en fast rutine: Sjekk påstanden i kilden, sammenlign med en annen kilde, og spør deg selv om svaret virker rimelig.",
    utfordring:
      "Be Gemini om fem fakta om et smalt tema du kan mye om. Hvor mange stemmer? Gå gjennom resultatet sammen med elevene.",
  },
  {
    dag: 17,
    verktoy: "gemini",
    tittel: "Veiledet læring – lær, ikke bare få svar",
    oppdagelse:
      "Gemini har en læringsmodus, <strong>Veiledet læring</strong> (Guided Learning), som forklarer trinn for trinn og stiller kontrollspørsmål underveis i stedet for bare å gi svaret.",
    tips:
      "Vis elevene forskjellen mellom å be om svaret og å bruke Gemini som en tålmodig læringspartner.",
    utfordring:
      "Velg et vanskelig begrep i faget og jobb deg gjennom det med veiledet læring. Hvilke spørsmål fikk deg til å tenke mest?",
  },
  {
    dag: 18,
    verktoy: "notebooklm",
    tittel: "Finn nye kilder",
    oppdagelse:
      "Med <strong>Finn kilder</strong> (Discover) kan NotebookLM søke etter relevante nettkilder om et tema og foreslå dem for notatboken din.",
    tips:
      "Se gjennom forslagene før du legger dem til. Hvem står bak nettsiden, og hvor ny er informasjonen?",
    utfordring:
      "La elevene bruke Finn kilder om et tema, og velge ut de tre mest troverdige kildene med en kort begrunnelse.",
  },
  {
    dag: 19,
    verktoy: "gemini",
    tittel: "Tilpass til ulike nivåer",
    oppdagelse:
      "Gemini kan skrive om en tekst til ulike nivåer, gjøre den lettlest eller oversette den til andre språk. Det gjør tilpasset opplæring enklere å få til.",
    tips:
      "Prøv: «Skriv om denne teksten i tre versjoner: lettlest, middels og utfordrende. Behold alle fagbegrepene, men forklar dem i den lettleste versjonen.»",
    utfordring:
      "Ta en fagtekst du bruker, og lag tre nivåer. Les gjennom og rett opp eventuelle faglige feil før du deler tekstene.",
  },
  {
    dag: 20,
    verktoy: "notebooklm",
    tittel: "Del notatboken din",
    oppdagelse:
      "Du kan dele en notatbok med kolleger eller elever. Avhengig av innstillingene kan mottakerne få full tilgang eller bare kunne chatte med kildene.",
    tips:
      "Del en ferdig notatbok med læreplanmål, oppgavetekst og vurderingskriterier, så elevene kan stille spørsmål om oppgaven når som helst.",
    utfordring:
      "Lag en «spør oppgaven»-notatbok til neste innlevering og del den med en kollega for tilbakemelding før elevene får den.",
  },
  {
    dag: 21,
    verktoy: "notebooklm",
    tittel: "Notater som blir nye kilder",
    oppdagelse:
      "Gode svar i chatten kan lagres som <strong>notater</strong> i notatboken. Notater kan også gjøres om til kilder, slik at du kan bygge videre på dem.",
    tips:
      "Samle de beste svarene fra en arbeidsøkt som notater, og gjør dem til en kilde – da får du en egen «oppsummeringskilde».",
    utfordring:
      "Lagre tre svar som notater, gjør dem om til én kilde, og be NotebookLM lage en quiz basert på den.",
  },
  {
    dag: 22,
    verktoy: "gemini",
    tittel: "Snakk med Gemini",
    oppdagelse:
      "Med <strong>Gemini Live</strong> i mobilappen kan du ha en muntlig samtale med Gemini. Det passer godt til å øve på muntlig fremstilling eller fremmedspråk.",
    tips:
      "Be om et rollespill: «Du er en servitør på en kafé i Madrid. Snakk enkel spansk med meg, og rett feilene mine etter hvert svar.»",
    utfordring:
      "Øv i fem minutter på et språk eller en muntlig presentasjon med Gemini Live. Hva var nyttig, og hva fungerte dårlig?",
  },
  {
    dag: 23,
    verktoy: "begge",
    tittel: "Lag din egen interaktive kalender",
    oppdagelse:
      "Denne kalenderen er inspirert av en idé fra Pedagog Malmö: Legg innholdet til 24 luker som kilde i en notatbok i Gemini, og be Gemini lage en interaktiv nettside ut fra kilden.",
    tips:
      'Vi har oversatt Pedagog Malmös <a href="dokumenter/24-dager-med-gemini.html">innholdsdokument</a> og <a href="dokumenter/prompt-julekalender.html">prompt</a> til norsk. Vil du jobbe videre etterpå? Ta med koden til Canvas i Gemini og beskriv endringene du ønsker.',
    utfordring:
      "Bruk samme metode til noe annet enn jul: en interaktiv begrepsbank, en digital skattejakt eller en læringssti for et emne.",
  },
  {
    dag: 24,
    verktoy: "begge",
    tittel: "God jul – og bruk KI med omtanke",
    oppdagelse:
      "Gemini og NotebookLM er kraftige verktøy, men de erstatter ikke faglig kunnskap, egen tenkning og gode samtaler. Det er når KI brukes bevisst at den gir mest læring.",
    tips:
      "Snakk med elevene om <em>når</em> KI hjelper læringen og når den blir en snarvei som tar bort læringen.",
    utfordring:
      "Skriv ned ett mål for hvordan du vil bruke KI i undervisningen eller studiene i det nye året. God jul!",
  },
];
