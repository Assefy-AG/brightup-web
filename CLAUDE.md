# brightup-web

Statische Website von Brightup (eine Startseite mit den Kapiteln KI-Governance und KI-Wertschöpfung, Impressum/Datenschutz). Kein Build-Schritt, kein Framework: HTML, CSS, ein kleines JS.

## Regeln für jede Änderung
- Botschaft (Ausrichtung, entschieden 11.11.2026): Tagline «Wir machen Ihren KI-Einsatz sicher und wirksam.», Unterzeile «Für Banken und Versicherer.». «Banken und Versicherer», nicht «Finanzinstitute» oder «Versicherungen». Nach aussen heissen die Bereiche KI-Governance («sicher») und KI-Wertschöpfung («wirksam»).
- Sprache: Deutsch in Schweizer Schreibweise (kein Eszett: «Massnahme», «grösser»), Sie-Form. Fliesstext deutsch («KI», «Daten»); Englisch nur in Produktnamen (AI Governance Officer, Data Governance Officer, AI Literacy, Expert Check).
- Ton: Prüfersprache, nüchtern, keine Ausrufezeichen, keine Superlative, kein Angstmarketing. Jede Aussage zu Regulatorik muss belegbar sein; im Zweifel weglassen.
- Keine Preise, kein Abrechnungsmodell, keine Angaben zur Grösse der Zielkunden auf der Seite.
- Keine Cookies, keine Analyse-Skripte, keine externen Einbindungen (Schriften, Video, Bilder liegen unter /assets). Externe Dienste nur als Links: Cal.com (Termin, `data-termin`; Erstgespräch cal.com/brightup/erstgespraech, KI-Reifegrad-Check cal.com/daniel-kramer-brightup/ki-reifegrad-check), LinkedIn. Wenn etwas Externes dazukommt, zuerst datenschutz.html anpassen.
- Kunden- und Partnerlogos nur mit Freigabe; keine Logos von Behörden (FINMA, EU).
- Texte zu KI-Governance schreibt und ändert Faisal, Texte zu KI-Wertschöpfung Daniel Krämer. Zwei Gesprächsangebote mit zwei Kalendern, nie vermischen: KI-Reifegrad-Check (wirksam) und Erstgespräch (sicher).
- In index.html kein style-Block und kein Skript mit eigenem Inhalt: Regeln in assets/css/site.css, Verhalten in assets/js/site.js.

## Design-System
- Farben: Text #0A1325, gedämpft #3D4A5C, Papier #FAFAFA, Weiss #FFFFFF, Linien #D5DBE3 / #E3E7EC, Akzent #2C6998, Schaltflächen #2C8ECF mit weisser Schrift, Türkis #70D0E7 (kleine Zeile und Rahmen im Hero, Rahmen des Buttons in der Kopfleiste, kleine Zeilen der Cases, «Betrieb» in der Phasengrafik, Kante der Karte «Betrieb» und Name der angesprungenen Phase per :target; sonst nicht), Dunkel #282E39 (Fusszeile, Kopfleiste auf Unterseiten und auf der Startseite nach dem Hero), Navy #061424 (Hero-Grund, Weiche, Bühne der Phasen, Cases), nur im Phasenabschnitt zwei Flächentöne als Variablen in .phasen-abschnitt: Grund #EFF3F7, Fuss #DCEAF5, Logo-Verlauf #3BE9F1 → #4AC6F9 (nur als 40x3-Linie über Titeln und als Kante der Buchungskästen: Erstgespräch, KI-Reifegrad-Check).
- Schrift: Source Serif 4 nur für Titel (h1 600, h2/h3 400), IBM Plex Sans für alles andere. Selbst gehostet unter /assets/fonts.
- Abstände: Abschnitte clamp(48px, 7vw, 88px), Container max. 1200px (1320px ab 1600px Breite), Seitenrand clamp(20px, 5vw, 96px). Radius 3 bis 4 px. Haarlinien statt Schatten.
- Aktiver Menüpunkt: weiss mit Unterstrich in #2C8ECF. Karten der Weiche: weiss auf Navy, Rahmen in Akzent bei Zeiger und Fokus, ohne Vergrösserung und Schatten. Piktogramme im Stil .kw-picto (Linien, Punkte, zwei Blautöne).
- Breakpoints: 1024px (Tablet, eine Spalte), 720px (Mobil, Menü als Klappe), 1600px (gross).
- Alle Tokens in assets/css/site.css unter :root.

## Struktur
- index.html, eine Seite in neun Blöcken, die Navigation springt zu Abschnitten:
  1 Hero (Video) → 2 Kundenlogos (Endlosband von rechts nach links ohne sichtbares Bedienelement, hält bei Zeiger; Pause-Knopf nur bei Tastaturfokus sichtbar) → 3 KI-Reifegrad-Check (#reifegrad-check, feste Adresse für Beiträge und Anschreiben; Einstieg für beide Bereiche; Kasten wie das Erstgespräch, darunter die drei Schritte #check-ablauf) → 4 Weiche «Unser Angebot in zwei Bereichen» (#angebot, zwei gleichwertige Karten Sicher und Wirksam, Zeilen und Buttons per Subgrid auf einer Linie; darunter #nutzen-und-risiko) → 5 Kapitel Sicher (#sicher: #anforderungen → Das Angebot mit sechs Kacheln, Marken #ki-inventar, #governance-officer, #ai-literacy → #vorgehen mit Reitern → #zertifizierungen) → 6 Kapitel Wirksam (#wirksam: #situationen mit vier Kacheln → Das Angebot in drei Phasen #so-arbeiten-wir mit #analyse, #umsetzung, #betrieb und #wirksam-zusatz) → 7 Über Brightup und Team (#ueber; Profile #faisal-rashed und #daniel-kraemer, Langtext, Ausbildung und Zitat im Aufklapper «Mehr zur Person») → 8 Cases (Karussell) → 9 Abschluss (#gespraech, zwei Wege mit je eigenem Kalender) → Fusszeile.
- Das Kapitel «Sicher» verantwortet Faisal: Text und Gestaltung nur mit ihm ändern. Das Angebot «Wirksam» steht nur im Phasenabschnitt, nicht noch einmal als Kacheln.
- Kapitel sind mit Eyebrows gekennzeichnet: «Sicher: KI-Governance» und «Wirksam: KI-Wertschöpfung».
- Zwei Prozessdarstellungen, nicht mischen: Schritte des Checks und Stufen im Vorgehen mit Ziffern im Kreis an einer waagrechten Linie (.steps); das Angebot «Wirksam» als drei Phasen mit Liniengrafik auf dunkler Bühne (.phasen), ohne Ziffern. Die Grafik ist ein SVG in der ersten Phase, die zweite und dritte zeigen ihren Ausschnitt per <use>; sie baut sich einmal von links nach rechts auf, ohne Skript und bei reduzierter Bewegung steht sie sofort da. Ab 721 px liegen die Zeilen der drei Phasen per Subgrid auf gleicher Höhe. Unter der Bühne heller Grund, je Phase eine Karte mit drei Leistungen (.leistung) und dem Nutzen als Fuss (.phase__nutzen); die Texte stehen auf der Achse der Phasentitel, die Karte ragt links und rechts darüber hinaus, die Kante oben nimmt die Linienfarbe der Phase auf. Mobil laufen die Flächen über die ganze Breite.
- Cases sind ein Karussell auf der Startseite (#cases, 7 Karten plus Anfrage-Karte); die Anfrage löst eine vorausgefüllte E-Mail aus. GIFs unter assets/img/cases.
- ki-wertschoepfung.html: nur noch Weiterleitung auf index.html#wirksam (meta refresh, noindex, canonical auf die Startseite), ohne style-Block und Skript.
- Kopfleiste auf allen Seiten: Sicher, Wirksam, Cases, Über uns und der Button «Kostenloses Erstgespräch»; ab 721 px einzeilig mit Button, darunter Menü als Klappe. Auf der Startseite bleibt sie beim Scrollen sichtbar (über dem Hero durchsichtig, danach dunkel) und markiert «Sicher» oder «Wirksam», solange das Kapitel im Bild ist; ohne Skript scrollt sie weg. Sprungziele landen unter der Kopfleiste (scroll-padding-top 84px, Marken innerhalb eines Abschnitts mit 24px Luft). Sprunglink «Zum Inhalt springen» auf allen Seiten.
- Seitenhöhe bei 1280 px Breite höchstens 11'500 px mit geschlossenen Aufklappern (22.12.2026, Phasen als Karten: 11'379 px in Chrome, 11'318 px in WebKit). Leistungen in den Phasen höchstens drei Zeilen bei 1280 px; der Nutzen steht grösser (17 px) und läuft in «Umsetzung» auf vier Zeilen. Texte unter den Schritten des Checks höchstens zwei Zeilen.
- impressum.html, datenschutz.html: getrennte Seiten, beide noindex.
- assets/js/site.js: Kopfleiste (fest, dunkel ab Ende des Hero), aktiver Bereich im Menü, Pause-Knopf des Logobands, Mobilmenü, Reiter, Zertifizierungs-Kacheln (aria-pressed), Balken-Animation beim Scrollen, Karussell, Aufbau der Phasengrafik, Jahr, Video bei reduzierter Bewegung angehalten.

## Offene Platzhalter
- AIGP- und IAPP-Kacheln: Schriftkacheln durch die offiziellen Badge-Dateien ersetzen (`<img>` in .cert-tile).
- Profil Dr. Faisal Rashed (#faisal-rashed): Rolle «Geschäftsführer» aus dem Impressum und Ausbildung aus seinem LinkedIn-Profil, beides von Faisal zu bestätigen. Kein Stand mit «[OFFEN» auf main.

## Veröffentlichen
Siehe README.md. Hosting ohne Build; Veröffentlichungsverzeichnis ist das Repo-Wurzelverzeichnis.
