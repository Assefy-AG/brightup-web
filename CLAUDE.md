# brightup-web

Statische Website von Brightup (Landingpage Test T1, Unterseite KI-Wertschöpfung, Impressum/Datenschutz). Kein Build-Schritt, kein Framework: HTML, CSS, ein kleines JS.

## Regeln für jede Änderung
- Botschaft (Ausrichtung, entschieden 11.11.2026): Tagline «Wir machen Ihren KI-Einsatz sicher und wirksam.», Unterzeile «Für Banken und Versicherer.». «Banken und Versicherer», nicht «Finanzinstitute» oder «Versicherungen». Nach aussen heissen die Bereiche KI-Governance («sicher») und KI-Wertschöpfung («wirksam»).
- Sprache: Deutsch in Schweizer Schreibweise (kein Eszett: «Massnahme», «grösser»), Sie-Form. Fliesstext deutsch («KI», «Daten»); Englisch nur in Produktnamen (AI Governance Officer, Data Governance Officer, AI Literacy, Expert Check).
- Ton: Prüfersprache, nüchtern, keine Ausrufezeichen, keine Superlative, kein Angstmarketing. Jede Aussage zu Regulatorik muss belegbar sein; im Zweifel weglassen.
- Keine Preise, kein Abrechnungsmodell, keine Angaben zur Grösse der Zielkunden auf der Seite.
- Keine Cookies, keine Analyse-Skripte, keine externen Einbindungen (Schriften, Video, Bilder liegen unter /assets). Externe Dienste nur als Links: Cal.com (Termin, `data-termin`; Erstgespräch cal.com/brightup/erstgespraech, KI-Reifegrad-Check cal.com/daniel-kramer-brightup/ki-reifegrad-check), LinkedIn. Wenn etwas Externes dazukommt, zuerst datenschutz.html anpassen.
- Kunden- und Partnerlogos nur mit Freigabe; keine Logos von Behörden (FINMA, EU).

## Design-System
- Farben: Text #0A1325, gedämpft #3D4A5C, Papier #FAFAFA, Weiss #FFFFFF, Linien #D5DBE3 / #E3E7EC, Akzent #2C6998, Schaltflächen #2C8ECF mit weisser Schrift, Türkis #70D0E7 (nur kleine Zeile und Rahmen im Hero), Dunkel #282E39 (Fusszeile, Kopf auf Unterseiten), Navy #061424 (Hero-Grund, Cases, «So arbeiten wir» auf der Unterseite), Logo-Verlauf #3BE9F1 → #4AC6F9 (nur als 40x3-Linie über Titeln und als Kante der Buchungskästen: Erstgespräch, KI-Reifegrad-Check).
- Schrift: Source Serif 4 nur für Titel (h1 600, h2/h3 400), IBM Plex Sans für alles andere. Selbst gehostet unter /assets/fonts.
- Abstände: Abschnitte clamp(48px, 7vw, 88px), Container max. 1200px (1320px ab 1600px Breite), Seitenrand clamp(20px, 5vw, 96px). Radius 3 bis 4 px. Haarlinien statt Schatten.
- Breakpoints: 1024px (Tablet, eine Spalte), 720px (Mobil, Menü als Klappe), 1600px (gross).
- Alle Tokens in assets/css/site.css unter :root.

## Struktur
- index.html: Hero (Video) → Kundenlogos → Anforderungen mit animierter Karte → Angebot (6 Kacheln) → KI-Reifegrad-Check (#ki-wertschoepfung, Kasten wie das Erstgespräch, Verweis auf die Unterseite) → Vorgehen (Reiter) → Zertifizierungen und Regelwerke (Kacheln mit Erläuterung) → Cases (Karussell) → Über Brightup → Erstgespräch → Fusszeile.
- Cases sind ein Karussell auf der Startseite (#cases, 7 Karten plus Anfrage-Karte); die Anfrage löst eine vorausgefüllte E-Mail aus. GIFs unter assets/img/cases.
- ki-wertschoepfung.html: Unterseite mit Einstieg (Standbild), Schmerzpunkten, Ablauf des Checks, Prozess als Karussell (Baustein .phasen, Stil und Skript in der Seite), Gegenüberstellung, Profil, Schluss-Aufruf. Fester Termin-Knopf auf dem Handy.
- Kopfleiste auf allen Seiten mit Eintrag «KI-Wertschöpfung»; zwischen 721 und 1024 px ohne Termin-Knopf, damit sie einzeilig bleibt. Sprunglink «Zum Inhalt springen» auf allen Seiten.
- impressum.html, datenschutz.html: getrennte Seiten, beide noindex.
- assets/js/site.js: Mobilmenü, Reiter, Zertifizierungs-Kacheln (aria-pressed), Balken-Animation beim Scrollen, Jahr.

## Offene Platzhalter
- AIGP- und IAPP-Kacheln: Schriftkacheln durch die offiziellen Badge-Dateien ersetzen (`<img>` in .cert-tile).

## Veröffentlichen
Siehe README.md. Hosting ohne Build; Veröffentlichungsverzeichnis ist das Repo-Wurzelverzeichnis.
