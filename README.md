# smart-building.net – Website

Astro 7, statisch, ohne Cookies, ohne Tracking. Die Schriften sind lokal eingebunden (DSGVO-konform, keine Google-Fonts-Abfrage).

## Befehle
- `npm install`: Abhängigkeiten installieren
- `npm run dev`: lokale Vorschau auf http://localhost:4321
- `npm run build`: fertige Website in `dist/` (dieser Ordner wird hochgeladen)

## Vor dem Livegang ausfüllen
1. **`src/data/site.ts`**: Inhaber, Straße, PLZ, Telefon (`telefonLink` für den Anruf-Button), optional WhatsApp.
2. **Formular**: `formEndpoint` und `formAccessKey` in `site.ts` setzen (z. B. Web3Forms). Solange leer, öffnet das Formular das E-Mail-Programm.
3. **Impressum** (`src/views/Impressum.astro`): USt-ID und nach der Eintragung die berufsrechtlichen Angaben (Handwerkskammer zu Köln).
4. **Datenschutz** (`src/views/Datenschutz.astro`): Hosting-Anbieter und Formular-Dienst eintragen, juristisch prüfen lassen.
5. **Kostenrechner** (`src/data/preise.ts`): Richtwerte mit dem Kunden abstimmen.
6. **Fotos**: Porträt des Inhabers einsetzen (Startseite + Über uns). KI-Stimmungsbilder nach und nach durch echte Projektfotos ersetzen (siehe „Bilder“).
7. **Über uns**: persönlichen Text des Inhabers einsetzen.
8. **Ab Dezember 2026**: Hinweis „Eröffnung“ in `site.ts` (`eroeffnung`) bzw. im Hero anpassen.

## Bilder
- Alle Fotos liegen in `src/assets/bilder/` und werden beim Build automatisch als AVIF/WebP in passenden Größen ausgeliefert.
- Aktuell **KI-generierte Stimmungsbilder** (keine realen Projekte, keine Personen). Echte Fotos einfach mit **gleichem Dateinamen** ersetzen, Zuordnung in `src/data/bilder.ts`.
- Hero: `hero-aus.jpg` und `hero-an.jpg` müssen **deckungsgleich** sein (gleicher Ausschnitt). Die Fensterbereiche, die per Klick leuchten, stehen als Prozentwerte in `src/components/HeroLive.astro` (`zones`). Bei einem neuen Hero-Foto diese Werte anpassen.
- Demo-Haus: pro Raum `raum-<id>-aus.jpg` und `raum-<id>-an.jpg` (deckungsgleich). Der Licht-Regler blendet stufenlos zwischen beiden über. IDs: wohnen, kueche, bad, flur, schlafen, kind, buero.
- **Echte Praxisfotos:** `src/assets/praxis/` + Einträge in `src/data/praxis.ts` (Kategorie, Bildunterschrift DE/SQ, passende Leistungen). Sie erscheinen automatisch in der Startseiten-Galerie, auf „Über uns“ (mit Filter) und auf den passenden Leistungsseiten. Originale liegen in `kunden-fotos/original/`.
  Vor dem Einbau prüfen: keine erkennbaren Personen ohne Einwilligung, keine lesbaren Kundennamen, Adressen, Passwörter auf Bildschirmen/Whiteboards.
- Porträt des Inhabers: Platzhalter auf der Startseite (Abschnitt „Ihr Ansprechpartner“) und unter „Über uns“. Hier bitte nur ein **echtes Foto** verwenden.

## Zweisprachig (Deutsch / Albanisch)
- Alle Seitentexte: `src/i18n/de.ts` und `src/i18n/sq.ts` (gleiche Struktur, Änderungen immer in beiden Dateien)
- Adressen der Seiten je Sprache: `src/i18n/config.ts`
- Leistungsseiten: `src/data/leistungen.ts` (DE) und `src/data/leistungen.sq.ts` (SQ)
- Ratgeber: `src/content/wissen/` (DE) und `src/content/wissen-sq/` (SQ). Gleicher Dateiname = gleicher Artikel.
- Seitenlayouts: `src/views/` (eine Vorlage pro Seitentyp für beide Sprachen)

## Struktur
- `src/pages/`: nur Routen (DE unter `/`, SQ unter `/sq/`), die Inhalte kommen aus `src/views/`
- `src/components/DemoHaus.astro`: interaktives Demo-Haus mit Bus-Monitor

## Veröffentlichung (Netlify)

Die Website läuft bei Netlify (Projekt `smartbuildinge`, Domain `smart-building.net`). Dieses Repository ist **nicht** automatisch mit Netlify verbunden: Änderungen hier gehen erst online, wenn die Website neu gebaut und bereitgestellt wird.

1. `npm install` und `npm run build` (Node 22), das Ergebnis liegt in `dist/`.
2. `npx netlify deploy --prod --dir=dist` (Zugang zum Netlify-Projekt nötig).

Das Kontaktformular läuft über Netlify Forms (Formular `anfrage`).

**Automatisch dabei:**
- `public/_redirects`: leitet alle alten Adressen (`/bereiche/knx/` usw., auch `/sq/bereiche/...`) dauerhaft (301) auf die neuen Seiten um. So geht kein bestehendes Google-Ranking verloren.
- `public/_headers`: Sicherheits-Header (HSTS, CSP, Clickjacking-Schutz) und Browser-Cache. Wird ein anderer Formular-Dienst als Web3Forms/Formspree genutzt, dessen Adresse bei `connect-src` ergänzen.

**Nach dem Livegang:**
1. Google Search Console: Domain bestätigen und `https://smart-building.net/sitemap-index.xml` einreichen.
2. Google-Unternehmensprofil anlegen (Kategorie „Elektriker“, Leverkusen) und mit der Website verknüpfen.
3. Stichprobe: `https://smart-building.net/bereiche/knx/` muss auf `/wissen/knx/` weiterleiten.

## Qualität (Lighthouse, mobil, geprüft am 28.09.2026)
Leistung 97–100 · Barrierefreiheit 100 · Best Practices 100 · SEO 100 (Startseite DE/SQ, Leistung, Kontakt, Kosten, Wissen)

## Hosting
`dist/` kann direkt auf Cloudflare Pages, Netlify oder jeden Webspace geladen werden. Sitemap (`/sitemap-index.xml`) und `robots.txt` werden automatisch erzeugt.
