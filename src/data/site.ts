// Zentrale Firmendaten – hier einmal ändern, überall aktualisiert.
// Alles in [eckigen Klammern] vor dem Livegang mit echten Daten ersetzen.

export const site = {
  name: 'Smart Building',
  url: 'https://smart-building.net',
  claim: 'Elektro & Gebäudeautomation',
  inhaber: 'Elsamed Alija',
  strasse: 'Theodor-Heuss-Ring', // TODO: Hausnummer ergänzen (Pflicht fürs Impressum)
  plz: '51377',
  ort: 'Leverkusen',
  land: 'Deutschland',
  telefon: '+49 157 32379967',
  telefonLink: '+4915732379967', // leer = Telefon wird nicht verlinkt
  email: 'info@smart-building.net',
  whatsapp: '4915732379967', // leer = kein WhatsApp-Button
  instagram: 'https://instagram.com/elsi_alija',
  // Eröffnung: lang und kurz, je Sprache (wird in Hero, Über uns und Footer verwendet)
  eroeffnung: 'Januar 2027',
  eroeffnungKurz: 'Jan. 2027',
  eroeffnungSq: 'janar 2027',
  eroeffnungSqKurz: 'jan. 2027',
  // Formular-Endpunkt (z. B. Web3Forms, Formspree oder eigene Cloudflare Function).
  // Leer = Formular öffnet das E-Mail-Programm mit vorausgefüllter Nachricht.
  formEndpoint: 'netlify', // 'netlify' = Netlify Forms, Benachrichtigung an info@ im Netlify-Projekt eingestellt
  ustId: '',
  // Nach Eintragung in die Handwerksrolle: Berufsbezeichnung, Staat der Verleihung, zuständige Kammer (HWK zu Köln, Heumarkt 12, 50667 Köln) – leer = Abschnitt ausgeblendet
  berufsrecht: '', // USt-IdNr. eintragen, sobald vorhanden – leer = Zeile im Impressum ausgeblendet
  formAccessKey: '',
  // Einzugsgebiet (für Texte und Google-Strukturdaten)
  einzugsgebiet: ['Leverkusen', 'Köln', 'Düsseldorf', 'Langenfeld', 'Leichlingen', 'Burscheid', 'Bergisch Gladbach', 'Solingen', 'Monheim am Rhein', 'Odenthal'],
  stadtteile: ['Opladen', 'Schlebusch', 'Wiesdorf', 'Quettingen', 'Lützenkirchen', 'Bergisch Neukirchen', 'Hitdorf', 'Rheindorf', 'Manfort', 'Steinbüchel'],
};

export const nav = [
  { href: '/leistungen/', label: 'Leistungen' },
  { href: '/privat/', label: 'Privat' },
  { href: '/gewerbe/', label: 'Gewerbe' },
  { href: '/smart-home-kosten/', label: 'Kosten' },
  { href: '/wissen/', label: 'Wissen' },
  { href: '/ueber-uns/', label: 'Über uns' },
];
