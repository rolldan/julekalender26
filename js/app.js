(function () {
  "use strict";

  var AAR = 2026;
  var LAGRINGSNOKKEL = "julekalender26-apnet";
  // Fast, "tilfeldig" rekkefølge på lukene i rutenettet.
  var REKKEFOLGE = [7, 18, 3, 12, 22, 1, 15, 9, 20, 5, 24, 11, 2, 17, 13, 8, 21, 4, 16, 10, 23, 6, 19, 14];
  var MANEDER = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august",
    "september", "oktober", "november", "desember"];
  var VERKTOY = {
    gemini: { navn: "Gemini", ikon: '<path d="M4 5h16v10H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 9h8M8 12h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
    notebooklm: { navn: "NotebookLM", ikon: '<path d="M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M6 3v18M10 8h5M10 12h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
    begge: { navn: "Gemini og NotebookLM", ikon: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' }
  };
  var LAAS_IKON = '<svg class="laas" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>';

  var params = new URLSearchParams(window.location.search);
  var testmodus = params.has("test");
  var simulertDato = tolkDato(params.get("dato"));

  var lukerPerDag = {};
  window.LUKER.forEach(function (l) { lukerPerDag[l.dag] = l; });

  var kalender = document.getElementById("kalender");
  var dialog = document.getElementById("luke-dialog");
  var melding = document.getElementById("melding");
  var aktivDag = null;
  var meldingTimer = null;

  function tolkDato(verdi) {
    if (!verdi || !/^\d{4}-\d{2}-\d{2}$/.test(verdi)) return null;
    var d = verdi.split("-").map(Number);
    var dato = new Date(d[0], d[1] - 1, d[2]);
    return isNaN(dato.getTime()) ? null : dato;
  }

  function idag() {
    return simulertDato || new Date();
  }

  function erApen(dag) {
    if (testmodus) return true;
    return idag() >= new Date(AAR, 11, dag);
  }

  function hentApnet() {
    try {
      var lagret = JSON.parse(localStorage.getItem(LAGRINGSNOKKEL) || "[]");
      return Array.isArray(lagret) ? lagret : [];
    } catch (e) {
      return [];
    }
  }

  function lagreApnet(liste) {
    try {
      localStorage.setItem(LAGRINGSNOKKEL, JSON.stringify(liste));
    } catch (e) { /* privat modus o.l. – kalenderen fungerer fortsatt */ }
  }

  function markerApnet(dag) {
    var liste = hentApnet();
    if (liste.indexOf(dag) === -1) {
      liste.push(dag);
      lagreApnet(liste);
    }
  }

  function datotekst(dag) {
    return dag + ". " + MANEDER[11];
  }

  function ikonSvg(verktoy, klasse) {
    return '<svg class="' + klasse + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + VERKTOY[verktoy].ikon + "</svg>";
  }

  function byggKalender() {
    var apnet = hentApnet();
    kalender.innerHTML = "";
    REKKEFOLGE.forEach(function (dag, i) {
      var luke = lukerPerDag[dag];
      var apen = erApen(dag);
      var erApnet = apnet.indexOf(dag) !== -1 && apen;
      var li = document.createElement("li");
      li.className = "luke-plass farge-" + (i % 6);

      var knapp = document.createElement("button");
      knapp.type = "button";
      knapp.className = "luke" + (apen ? " kan-apnes" : " laast") + (erApnet ? " apnet" : "");
      knapp.dataset.dag = dag;
      if (!apen) knapp.setAttribute("aria-disabled", "true");
      knapp.setAttribute("aria-label", erApnet
        ? "Luke " + dag + ", åpnet: " + luke.tittel
        : apen ? "Luke " + dag + ", klar til å åpnes"
        : "Luke " + dag + ", låst til " + datotekst(dag));

      knapp.innerHTML =
        '<span class="luke-innside" aria-hidden="true">' +
          ikonSvg(luke.verktoy, "luke-ikon") +
          '<span class="luke-tittel">' + luke.tittel + "</span>" +
        "</span>" +
        '<span class="luke-dor" aria-hidden="true">' +
          '<span class="luke-nummer">' + dag + "</span>" +
          (apen ? "" : LAAS_IKON) +
        "</span>";

      knapp.addEventListener("click", function () { klikkLuke(dag, knapp); });
      li.appendChild(knapp);
      kalender.appendChild(li);
    });
    oppdaterFremdrift();
  }

  function oppdaterFremdrift() {
    var antall = hentApnet().filter(erApen).length;
    document.getElementById("fremdrift-fyll").style.width = (antall / 24 * 100) + "%";
    document.querySelector(".fremdrift-linje").setAttribute("aria-valuenow", antall);
    document.getElementById("fremdrift-tekst").textContent = antall === 24
      ? "Du har åpnet alle 24 lukene. God jul!"
      : "Du har åpnet " + antall + " av 24 luker.";
  }

  function visMelding(tekst) {
    melding.textContent = tekst;
    melding.classList.add("synlig");
    clearTimeout(meldingTimer);
    meldingTimer = setTimeout(function () { melding.classList.remove("synlig"); }, 3200);
  }

  function klikkLuke(dag, knapp) {
    if (!erApen(dag)) {
      knapp.classList.remove("rist");
      void knapp.offsetWidth;
      knapp.classList.add("rist");
      visMelding("Tålmodighet! Luke " + dag + " kan åpnes " + datotekst(dag) + ".");
      return;
    }
    var forsteGang = !knapp.classList.contains("apnet");
    markerApnet(dag);
    knapp.classList.add("apnet");
    knapp.setAttribute("aria-label", "Luke " + dag + ", åpnet: " + lukerPerDag[dag].tittel);
    oppdaterFremdrift();
    var reduser = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(function () { visLuke(dag); }, forsteGang && !reduser ? 650 : 0);
  }

  function visLuke(dag) {
    var luke = lukerPerDag[dag];
    aktivDag = dag;
    document.getElementById("dialog-dato").textContent = "Luke " + dag + " · " + datotekst(dag);
    document.getElementById("dialog-tittel").textContent = luke.tittel;
    var merkelapp = document.getElementById("dialog-merkelapp");
    merkelapp.className = "merkelapp merkelapp-" + luke.verktoy;
    merkelapp.innerHTML = ikonSvg(luke.verktoy, "merkelapp-ikon") + VERKTOY[luke.verktoy].navn;
    // Innholdet kommer fra vår egen luker.js og kan inneholde enkel formatering.
    document.getElementById("dialog-oppdagelse").innerHTML = luke.oppdagelse;
    document.getElementById("dialog-tips").innerHTML = luke.tips;
    document.getElementById("dialog-utfordring").innerHTML = luke.utfordring;

    var forrige = document.getElementById("forrige-luke");
    var neste = document.getElementById("neste-luke");
    forrige.disabled = dag <= 1;
    neste.disabled = dag >= 24 || !erApen(dag + 1);

    if (!dialog.open) dialog.showModal();
    dialog.querySelector("article").scrollTop = 0;
  }

  function bla(retning) {
    var ny = aktivDag + retning;
    if (ny < 1 || ny > 24 || !erApen(ny)) return;
    markerApnet(ny);
    var knapp = kalender.querySelector('[data-dag="' + ny + '"]');
    if (knapp) {
      knapp.classList.add("apnet");
      knapp.setAttribute("aria-label", "Luke " + ny + ", åpnet: " + lukerPerDag[ny].tittel);
    }
    oppdaterFremdrift();
    visLuke(ny);
  }

  document.getElementById("lukk-dialog").addEventListener("click", function () { dialog.close(); });
  document.getElementById("forrige-luke").addEventListener("click", function () { bla(-1); });
  document.getElementById("neste-luke").addEventListener("click", function () { bla(1); });
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", function () {
    var knapp = kalender.querySelector('[data-dag="' + aktivDag + '"]');
    if (knapp) knapp.focus();
  });
  document.addEventListener("keydown", function (e) {
    if (!dialog.open) return;
    if (e.key === "ArrowRight") bla(1);
    if (e.key === "ArrowLeft") bla(-1);
  });

  document.getElementById("nullstill").addEventListener("click", function () {
    if (window.confirm("Vil du lukke alle lukene igjen?")) {
      lagreApnet([]);
      byggKalender();
      visMelding("Alle lukene er lukket igjen.");
    }
  });

  if (testmodus || simulertDato) {
    var banner = document.getElementById("testbanner");
    banner.hidden = false;
    banner.innerHTML = (testmodus
      ? "Testmodus: alle luker kan åpnes."
      : "Forhåndsvisning: kalenderen later som datoen er " + simulertDato.getDate() + ". " +
        MANEDER[simulertDato.getMonth()] + " " + simulertDato.getFullYear() + ".") +
      ' <a href="' + window.location.pathname + '">Gå til vanlig visning</a>';
  }

  byggKalender();

  // Snøfall – av hvis brukeren foretrekker redusert bevegelse.
  (function sno() {
    var lerret = document.getElementById("sno");
    if (!lerret.getContext || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lerret.remove();
      return;
    }
    var ctx = lerret.getContext("2d");
    var fnugg = [];
    var b, h;
    function storrelse() {
      var dpr = window.devicePixelRatio || 1;
      b = window.innerWidth; h = window.innerHeight;
      lerret.width = b * dpr; lerret.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var antall = Math.min(120, Math.round(b / 12));
      fnugg = [];
      for (var i = 0; i < antall; i++) {
        fnugg.push({ x: Math.random() * b, y: Math.random() * h, r: Math.random() * 2.2 + .8,
          v: Math.random() * .6 + .3, s: Math.random() * Math.PI * 2 });
      }
    }
    function tegn() {
      ctx.clearRect(0, 0, b, h);
      ctx.fillStyle = "rgba(255,255,255,.8)";
      ctx.beginPath();
      fnugg.forEach(function (f) {
        f.y += f.v; f.s += .01; f.x += Math.sin(f.s) * .3;
        if (f.y > h + 5) { f.y = -5; f.x = Math.random() * b; }
        ctx.moveTo(f.x, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      });
      ctx.fill();
      requestAnimationFrame(tegn);
    }
    window.addEventListener("resize", storrelse);
    storrelse();
    tegn();
  })();
})();
