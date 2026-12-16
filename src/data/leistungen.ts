export type Leistung = {
  slug: string;
  titel: string;
  tags: string[];
  kurz: string;
  seoTitle: string;
  description: string;
  h1: string;
  intro: string;
  umfang: string[];
  nutzen: { t: string; d: string }[];
  beispiele: { ort: string; d: string }[];
  technik: { t: string; d: string }[];
  faq: { q: string; a: string }[];
  wissen?: string;
  // Hersteller, mit deren Systemen gearbeitet wird (Text + Link, keine Logos/Fremdbilder)
  systeme?: { name: string; d: string; url: string }[];
};

export const leistungen: Leistung[] = [
  {
    slug: 'elektroinstallation',
    titel: 'Elektroinstallation & Verteilerbau',
    tags: ['DIN VDE 0100-Reihe'],
    kurz: 'Leitungsberechnung, Absicherung und Verteiler mit Platz für die Automation. Normgerecht und sauber dokumentiert.',
    seoTitle: 'Elektroinstallation & Verteilerbau in Leverkusen',
    description: 'Elektroinstallation für Neubau und Sanierung in Leverkusen und Umgebung: Verteilerbau, Leitungsplanung, Überspannungsschutz und Vorbereitung für KNX und Smart Home.',
    h1: 'Elektroinstallation, die schon an morgen denkt',
    intro: 'Jedes smarte Gebäude beginnt mit Kabeln, Verteilern und Absicherung. Wir planen die Elektroinstallation so, dass Automation, PV-Anlage und Wallbox von Anfang an Platz haben, auch wenn Sie sie erst in ein paar Jahren nachrüsten.',
    umfang: [
      'Planung der Elektroinstallation nach der Normenreihe DIN VDE 0100',
      'Verteiler- und Schaltschrankbau mit Reserve für Aktoren und Gateways',
      'Sternförmige Leitungsführung für Licht, Jalousien und Steckdosen',
      'Busleitung (KNX), DALI-Steuerleitung und Leerrohre in einem Zug',
      'Netzwerkverkabelung und Netzwerkschrank',
      'Überspannungs- und Fehlerstromschutz nach aktueller VDE',
      'Vorbereitung für PV-Anlage, Speicher, Wallbox und Wärmepumpe',
      'Dokumentation mit Stromlaufplänen und Verteilerbeschriftung',
    ],
    nutzen: [
      { t: 'Keine Stemmarbeiten später', d: 'Wer beim Rohbau an Leerrohre und Reserven denkt, erweitert später per Software statt mit dem Bohrhammer.' },
      { t: 'Ein Ansprechpartner', d: 'Elektro und Automation aus einer Planung. Keine Abstimmungsprobleme zwischen Elektriker und Integrator.' },
      { t: 'Sicherheit nach Norm', d: 'Schutzkonzepte nach aktueller DIN VDE 0100 schützen Menschen, Gebäude und empfindliche Elektronik.' },
    ],
    beispiele: [
      { ort: 'Neubau', d: 'Komplette Elektroinstallation: Planung, Installation, Programmierung, Dokumentation und Inbetriebnahme.' },
      { ort: 'Sanierung', d: 'Erneuerung von Verteiler und Leitungen im Altbau, mit Funklösungen dort, wo keine neuen Kabel möglich sind.' },
      { ort: 'Gewerbe', d: 'Unterverteilungen für Büroflächen, flexibel aufteilbar für spätere Mieterwechsel.' },
    ],
    technik: [
      { t: 'DIN VDE 0100', d: 'Errichten von Niederspannungsanlagen' },
      { t: 'DIN 18015', d: 'Planung elektrischer Anlagen in Wohngebäuden' },
      { t: 'VDE 0185-305', d: 'Blitzschutzanlagen' },
      { t: 'VDE-AR-N 4100', d: 'Anforderungen des Netzbetreibers an Zählerplatz und Anschluss' },
    ],
    faq: [
      { q: 'Muss ich mich beim Neubau schon für ein Smart Home entscheiden?', a: 'Nicht für alles, aber für die Infrastruktur. Wenn Busleitung, Leerrohre und ein ausreichend großer Verteiler vorhanden sind, können Sie Funktionen später schrittweise ergänzen.' },
      { q: 'Wie groß muss der Verteiler sein?', a: 'Für ein Einfamilienhaus mit KNX sind drei- bis vierfeldrige Verteiler üblich. Wir planen zusätzlich 20 bis 30 Prozent Reserve ein.' },
      { q: 'Ist Überspannungsschutz Pflicht?', a: 'Bei Neubauten und wesentlichen Änderungen ist ein Überspannungsschutz nach DIN VDE 0100-443 und -534 heute in aller Regel erforderlich. Er schützt vor allem teure Elektronik.' },
    ],
    wissen: 'elektroinstallation',
  },
  {
    slug: 'knx',
    titel: 'KNX Smart Home & Gebäude',
    tags: ['KNX', 'ETS'],
    kurz: 'Licht, Jalousien, Heizung und Sicherheit über das grüne Buskabel. Programmiert in der ETS, dezentral und zuverlässig.',
    seoTitle: 'KNX Smart Home in Leverkusen – Planung & Programmierung',
    description: 'KNX Planung, Installation und ETS-Programmierung in Leverkusen, Köln und Umgebung. Herstellerunabhängig, dezentral und mit vollständiger Projektübergabe.',
    h1: 'KNX: das Nervensystem für Ihr Gebäude',
    intro: 'KNX ist der weltweite Standard für Gebäudeautomation mit über 500 Herstellern. Taster, Präsenzmelder und Aktoren sprechen direkt miteinander, ohne zentralen Server. Fällt ein Gerät aus, läuft der Rest weiter.',
    umfang: [
      'Bedarfsanalyse und Raumbuch: Was soll in welchem Raum passieren?',
      'Systemplanung mit Linien, Bereichen und Gruppenadressen',
      'Auswahl von Tastern, Präsenzmeldern und Aktoren herstellerunabhängig',
      'Installation und Inbetriebnahme',
      'Programmierung in der ETS mit Szenen, Zeitschaltungen und Logiken',
      'Visualisierung per App und Wandpanel',
      'Übergabe des vollständigen ETS-Projekts an Sie',
    ],
    nutzen: [
      { t: 'Herstellerunabhängig', d: 'Taster von Gira, Aktoren von MDT, Präsenzmelder von Steinel: Alles funktioniert zusammen. Sie sind nie an einen Anbieter gebunden.' },
      { t: 'Ihr Projekt gehört Ihnen', d: 'Sie erhalten das komplette ETS-Projekt. Jeder zertifizierte KNX-Partner kann Ihre Anlage später weiter betreuen.' },
      { t: 'Über Jahrzehnte erweiterbar', d: 'KNX ist abwärtskompatibel. Geräte von heute arbeiten mit Geräten aus den 90er-Jahren zusammen.' },
    ],
    beispiele: [
      { ort: 'Einfamilienhaus', d: 'Ein Tastendruck an der Haustür schaltet alle Lichter aus, senkt die Heizung und aktiviert die Alarmanlage.' },
      { ort: 'Büro', d: 'Präsenzmelder schalten Licht und Klima nur bei Nutzung. Räume werden per Software neu aufgeteilt.' },
      { ort: 'Hotel', d: 'Beim Check-in heizt das Zimmer vor, beim Check-out wechselt es in den Standby.' },
    ],
    technik: [
      { t: 'KNX TP', d: 'Busleitung parallel zur Stromleitung, der Standard im Neubau' },
      { t: 'KNX RF', d: 'Funk für Nachrüstung und Denkmalschutz' },
      { t: 'KNX IP', d: 'Schnelle Hauptlinie und Anbindung an Apps' },
      { t: 'ETS 6', d: 'Die herstellerunabhängige Planungssoftware' },
    ],
    faq: [
      { q: 'Was kostet KNX im Einfamilienhaus?', a: 'Als Faustregel rechnet man mit einem Aufpreis gegenüber einer klassischen Installation. Die Spanne hängt stark vom Umfang ab. Eine Orientierung finden Sie auf unserer Seite zu den Smart-Home-Kosten, ein genaues Angebot erhalten Sie nach dem Erstgespräch.' },
      { q: 'Funktioniert KNX auch ohne Internet?', a: 'Ja. KNX arbeitet komplett lokal. Das Internet brauchen Sie nur für den Fernzugriff per App.' },
      { q: 'Kann ich KNX im Altbau nachrüsten?', a: 'Ja, mit KNX RF (Funk) oder einer Kombination aus Funk und bestehenden Leitungen. Wir prüfen vor Ort, was sinnvoll ist.' },
      { q: 'Bekomme ich das ETS-Projekt?', a: 'Ja, immer. Das Projekt ist Teil der Übergabe. So bleiben Sie unabhängig.' },
    ],
    wissen: 'knx',
  },
  {
    slug: 'lichtsteuerung-dali',
    titel: 'Lichtsteuerung mit DALI',
    tags: ['DALI-2', 'DT8'],
    kurz: 'Szenen, Tageslichtregelung und Tunable White. Jede Leuchte ist einzeln adressierbar und meldet Defekte zurück.',
    seoTitle: 'DALI Lichtsteuerung & Tunable White in Leverkusen',
    description: 'DALI-2 Lichtsteuerung für Wohnhaus, Büro, Hotel und Halle: Lichtszenen, Tunable White, Tageslichtregelung und Notlichttest. Planung und Programmierung aus Leverkusen.',
    h1: 'Licht, das mitdenkt',
    intro: 'Mit DALI wird jede Leuchte einzeln ansprechbar: synchrones Dimmen, Lichtszenen per Knopfdruck und Farbtemperatur, die dem Tagesverlauf folgt. Defekte meldet das System von selbst.',
    umfang: [
      'Lichtplanung mit Szenen für Wohnen, Arbeiten und Entspannen',
      'Auswahl DALI-2 zertifizierter Treiber und Sensoren',
      'Adressierung, Gruppen und Szenen',
      'Tunable White (DT8) und farbige Akzente mit RGBW',
      'Tageslicht- und Präsenzregelung',
      'Anbindung an KNX, BACnet oder Home Assistant über Gateways',
      'Automatischer Notlichttest (DT1) im Gewerbe',
    ],
    nutzen: [
      { t: 'Wohlfühlen', d: 'Kühles, klares Licht am Morgen, warmes Licht am Abend. Tunable White unterstützt Ihren natürlichen Rhythmus.' },
      { t: 'Energie sparen', d: 'Konstantlichtregelung dimmt, sobald genug Tageslicht da ist. Im Büro spart das spürbar Stromkosten.' },
      { t: 'Weniger Wartung', d: 'Jede Leuchte meldet ihren Zustand. Defekte fallen sofort auf, nicht erst beim nächsten Rundgang.' },
    ],
    beispiele: [
      { ort: 'Wohnhaus', d: 'Szenen wie „Kochen“, „Essen“ und „Kino“ auf einem Taster. Nachts leitet ein sanftes Orientierungslicht.' },
      { ort: 'Hotel', d: 'Flure mit 10 % Grundlicht, bei Bewegung 80 %. Die Lobby wechselt ihre Stimmung mit der Tageszeit.' },
      { ort: 'Halle', d: 'Meldung „Treiberausfall Leuchte 45, Halle 3“ direkt im Leitstand, dazu der automatische Notlichttest.' },
    ],
    technik: [
      { t: 'DALI-2', d: 'Zertifizierte Interoperabilität von Treibern und Sensoren' },
      { t: 'DT6', d: 'LED-Treiber mit einem Kanal' },
      { t: 'DT8', d: 'Farbtemperatur und Farbe mit nur einer Adresse' },
      { t: 'DT1', d: 'Einzelbatterie-Notlicht mit automatischem Test' },
    ],
    faq: [
      { q: 'Brauche ich DALI, wenn ich schon KNX habe?', a: 'Für wenige Leuchten reichen KNX-Dimmaktoren. Bei vielen Leuchten, Tunable White oder im Gewerbe ist DALI wirtschaftlicher und flexibler, angebunden über ein KNX-DALI-Gateway.' },
      { q: 'Was ist Tunable White?', a: 'Leuchten, deren Farbtemperatur sich stufenlos von warmweiß bis kaltweiß einstellen lässt. Mit DALI DT8 geschieht das über eine einzige Adresse pro Leuchte.' },
      { q: 'Wie viele Leuchten passen an eine DALI-Linie?', a: 'Bis zu 64 Betriebsgeräte pro Linie, organisiert in bis zu 16 Gruppen und 16 Szenen. Für größere Anlagen werden mehrere Linien kombiniert.' },
    ],
    wissen: 'dali',
  },
  {
    slug: 'home-assistant',
    titel: 'Bedienung & Visualisierung',
    tags: ['Home Assistant'],
    kurz: 'Eine App für alles statt fünf Hersteller-Apps. Wandpanel, Smartphone und Sprache laufen lokal im Haus, auch ohne Internet.',
    seoTitle: 'Home Assistant Installation & Visualisierung in Leverkusen',
    description: 'Home Assistant professionell eingerichtet: eine App für KNX, DALI, PV, Sonos und mehr. Lokale Steuerung, Wandpanels, sichere Fernzugriffe und Backups. Aus Leverkusen.',
    h1: 'Eine Oberfläche für Ihr ganzes Haus',
    intro: 'Heizung, Licht, Kamera, Wechselrichter und Musik haben meist eigene Apps. Home Assistant führt alles in einer Oberfläche zusammen, lokal im Haus und ohne Cloud-Zwang. Wir richten es professionell ein, damit es stabil läuft.',
    umfang: [
      'Auswahl und Einrichtung der Hardware (Mini-PC, Funk-Sticks)',
      'Anbindung von KNX, DALI, Modbus, Zigbee, Thread und Matter',
      'Integration von Geräten wie Sonos, Hue, Wechselrichter und Wallbox',
      'Dashboards für Smartphone, Tablet und Wandpanel',
      'Automationen über Herstellergrenzen hinweg',
      'Sicherer Fernzugriff per VPN',
      'Automatische Backups und Update-Betreuung',
    ],
    nutzen: [
      { t: 'Lokal statt Cloud', d: 'Ihre Daten bleiben im Haus. Schaltbefehle laufen ohne Umweg über fremde Server und funktionieren auch ohne Internet.' },
      { t: 'Alle Marken, eine App', d: 'Mehrere tausend Integrationen verbinden Geräte, die sich sonst nie verstehen würden.' },
      { t: 'Profi-Basis bleibt', d: 'KNX und DALI steuern weiterhin selbstständig. Home Assistant ist die Bedienoberfläche obendrauf, kein einzelner Ausfallpunkt.' },
    ],
    beispiele: [
      { ort: 'Wandpanel', d: 'Solarertrag, Türkamera und alle Raumtemperaturen auf einen Blick im Flur.' },
      { ort: 'Automation', d: 'Wenn der Strom günstig ist und jemand zu Hause ist, startet die Waschmaschine automatisch.' },
      { ort: 'Szene', d: '„Kino“: KNX-Jalousien fahren herunter, der Fernseher geht an, das Licht dimmt auf 15 %.' },
    ],
    technik: [
      { t: 'Home Assistant', d: 'Open-Source-Zentrale mit monatlichen Updates' },
      { t: 'Matter & Thread', d: 'Neuer herstellerübergreifender Funkstandard' },
      { t: 'Zigbee', d: 'Sensoren, Leuchtmittel und Thermostate ohne Hersteller-Bridge' },
      { t: 'WireGuard', d: 'Verschlüsselter Fernzugriff ohne offene Ports' },
    ],
    faq: [
      { q: 'Ist Home Assistant nicht nur etwas für Bastler?', a: 'Die Software kommt aus der Community, wird aber weltweit professionell eingesetzt. Entscheidend ist eine saubere Einrichtung mit stabiler Hardware, Backups und kontrollierten Updates. Genau das übernehmen wir.' },
      { q: 'Was passiert, wenn der Home-Assistant-Server ausfällt?', a: 'Bei einer KNX- oder DALI-Anlage funktionieren Taster, Licht und Heizung weiter, denn diese Systeme arbeiten eigenständig. Aus dem Backup ist der Server in kurzer Zeit wiederhergestellt.' },
      { q: 'Kann ich meine vorhandenen Geräte einbinden?', a: 'In den meisten Fällen ja. Wir prüfen im Erstgespräch, welche Geräte Sie haben und wie sie sich integrieren lassen.' },
    ],
    wissen: 'home-assistant',
  },
  {
    slug: 'energie',
    titel: 'Energie & Zähler',
    tags: ['PV', 'Wallbox', 'Wärmepumpe', 'RLT-Anlage'],
    kurz: 'PV-Anlage, Wallbox, Wärmepumpe und Zähler in einem System. So nutzen Sie Ihren Solarstrom dann, wenn er da ist.',
    seoTitle: 'Energiemanagement: PV, Wallbox & Wärmepumpe vernetzen – Leverkusen',
    description: 'Energiemanagement für Wohnhaus und Gewerbe: PV-Überschussladen, Wärmepumpe, Speicher und Stromzähler über Modbus vernetzen. Planung und Integration aus Leverkusen.',
    h1: 'Eigenen Strom intelligent nutzen',
    intro: 'Wechselrichter, Wallbox, Wärmepumpe und Stromzähler sprechen fast immer Modbus. Wir verbinden sie zu einem System, das selbst entscheidet, wann der Solarstrom ins Auto, in den Speicher oder in die Heizung fließt.',
    umfang: [
      'Anbindung von PV-Wechselrichter und Batteriespeicher',
      'PV-Überschussladen für die Wallbox',
      'Wärmepumpe mit SG-Ready oder Modbus einbinden',
      'Unterzähler für einzelne Verbraucher und Mieteinheiten',
      'Energie-Dashboard mit Verlauf und Auswertung',
      'Dynamische Stromtarife in Automationen nutzen',
    ],
    nutzen: [
      { t: 'Mehr Eigenverbrauch', d: 'Verbraucher starten dann, wenn die Sonne scheint. Jede selbst genutzte Kilowattstunde ist günstiger als eingekaufte.' },
      { t: 'Volle Transparenz', d: 'Sie sehen live, was Ihre Anlage erzeugt und wo im Haus Strom verbraucht wird.' },
      { t: 'Herstellerunabhängig', d: 'Kein geschlossenes System eines einzelnen Wechselrichter-Herstellers. Komponenten bleiben austauschbar.' },
    ],
    beispiele: [
      { ort: 'Wallbox', d: 'Bei Überschuss lädt das Auto mit Solarstrom, bei Wolken pausiert es automatisch.' },
      { ort: 'Wärmepumpe', d: 'Mittags heizt die Wärmepumpe den Warmwasserspeicher mit PV-Strom vor.' },
      { ort: 'Gewerbe', d: 'Unterzähler pro Mieteinheit, automatisch ausgelesen für die Nebenkostenabrechnung.' },
    ],
    technik: [
      { t: 'Modbus TCP / RTU', d: 'Standard für Zähler, Wechselrichter und Wallboxen' },
      { t: 'SG-Ready', d: 'Schnittstelle für netzdienliche Wärmepumpen' },
      { t: 'KNX-Zähler', d: 'Verbrauchsmessung direkt im Bussystem' },
      { t: 'Home Assistant Energy', d: 'Übersichtliches Energie-Dashboard' },
    ],
    faq: [
      { q: 'Funktioniert das mit meiner vorhandenen PV-Anlage?', a: 'In den meisten Fällen ja. Viele gängige Wechselrichter bieten eine Modbus-Schnittstelle. Wir prüfen Ihr Modell vorab.' },
      { q: 'Brauche ich dafür ein komplettes Smart Home?', a: 'Nein. Energiemanagement lässt sich auch als eigenständiges Projekt umsetzen und später erweitern.' },
    ],
    wissen: 'modbus',
  },
  {
    slug: 'gebaeudeautomation-gewerbe',
    titel: 'Gebäudeautomation für Gewerbe',
    tags: ['BACnet', 'Modbus', 'KNX', 'Gebäudeautomation'],
    kurz: 'Heizung, Klima, Licht und Zutritt verschiedener Hersteller in einer Leitstelle, mit freier Herstellerwahl bei jeder Erweiterung.',
    seoTitle: 'Gebäudeautomation für Gewerbe, Büro & Hotel – BACnet & KNX',
    description: 'Gebäudeautomation für Büro, Hotel, Praxis und Halle: BACnet, KNX, DALI und Modbus herstellerübergreifend integriert. Energieeffizient und flexibel. Aus Leverkusen.',
    h1: 'Ein Gebäude, eine Leitstelle',
    intro: 'Heizung von Hersteller A, Klima von Hersteller B, Zutritt von Hersteller C: Wenn diese Systeme nicht miteinander sprechen, verschwenden Sie Energie und Zeit. Wir integrieren sie herstellerübergreifend zu einem System.',
    umfang: [
      'Bestandsaufnahme vorhandener Anlagen und Schnittstellen',
      'Integrationskonzept mit BACnet, KNX, DALI und Modbus',
      'Präsenz- und bedarfsgeführte Regelung von Licht und Klima',
      'Zentrale Visualisierung und Alarmierung',
      'Energiemonitoring über mehrere Gebäude',
      'Gateways zwischen den Systemen',
      'Wartungsverträge und Fernbetreuung',
    ],
    nutzen: [
      { t: 'Kein Vendor Lock-in', d: 'Offene Standards bedeuten: Bei jeder Erweiterung wählen Sie das beste Angebot, nicht das des Erstausrüsters.' },
      { t: 'Niedrigere Betriebskosten', d: 'Licht und Klima laufen nur, wenn Räume genutzt werden. Das senkt Energiekosten dauerhaft.' },
      { t: 'Flexible Flächen', d: 'Bei Umbauten werden Taster und Leuchten per Software neu zugeordnet, ohne neue Leitungen.' },
    ],
    beispiele: [
      { ort: 'Büro', d: 'Verlässt der letzte Mitarbeiter das Gebäude, schalten Licht und Klima automatisch ab.' },
      { ort: 'Hotel', d: 'Zimmerstatus aus dem Hotelsystem steuert Heizung, Licht und Vorhänge.' },
      { ort: 'Schule', d: 'Energieverbrauch aller Gebäude auf einem Dashboard für den Hausmeister.' },
    ],
    technik: [
      { t: 'BACnet/IP & MS/TP', d: 'Weltstandard der Gebäudeleittechnik (ISO 16484-5)' },
      { t: 'BACnet/SC', d: 'Verschlüsselte Kommunikation nach aktuellem Stand' },
      { t: 'BTL-Zertifizierung', d: 'Wir setzen geprüfte Komponenten ein' },
      { t: 'KNX, DALI, Modbus', d: 'Für Raum-, Licht- und Messtechnik' },
    ],
    faq: [
      { q: 'Können bestehende Anlagen weiterverwendet werden?', a: 'Oft ja. Über Gateways lassen sich vorhandene Heizungs-, Klima- und Lichtanlagen einbinden. Wir prüfen die Schnittstellen im Rahmen einer Bestandsaufnahme.' },
      { q: 'Für welche Gebäudegrößen lohnt sich das?', a: 'Von der Arztpraxis bis zum Bürokomplex. Entscheidend ist, wie viele Gewerke zusammenarbeiten sollen und wie hoch die Energiekosten sind.' },
    ],
    wissen: 'bacnet',
  },
  {
    slug: 'nshv-blitzschutz',
    titel: 'NSHV, NSV & Blitzschutz',
    tags: ['DIN EN 61439', 'VDE 0185-305'],
    kurz: 'Niederspannungs-Haupt- und Unterverteilungen sowie äußerer und innerer Blitzschutz, mit Messung und Protokoll.',
    seoTitle: 'NSHV, Unterverteilungen & Blitzschutz in Leverkusen',
    description: 'Niederspannungs-Hauptverteilung (NSHV), Unterverteilungen (NSV) und Blitzschutzsysteme für Gewerbe, Wohnanlagen und öffentliche Gebäude in Leverkusen und Umgebung. Planung, Errichtung, Erdungsmessung und Dokumentation.',
    h1: 'Die Energie verteilen und das Gebäude schützen',
    intro: 'Hinter jedem größeren Gebäude steht eine Hauptverteilung, die Strom sicher auf Etagen, Anlagen und Mieter verteilt. Und auf dem Dach eine Blitzschutzanlage, die im Ernstfall Menschen und Technik schützt. Wir planen und bauen beides so, dass es übersichtlich, erweiterbar und sauber dokumentiert ist.',
    umfang: [
      'Niederspannungs-Hauptverteilungen (NSHV) mit Sammelschienen und NH-Lasttrennleisten',
      'Unterverteilungen (NSV) für Etagen, Mieteinheiten und technische Anlagen',
      'Selektivität, Leitungs- und Kurzschlussberechnung',
      'Überspannungsschutz Typ 1, 2 und 3 als abgestimmtes Konzept',
      'Äußerer Blitzschutz: Fangeinrichtungen, Fangstangen und Ableitungen',
      'Erdungsanlagen, Potentialausgleich und Fundamenterder',
      'Erdungs- und Übergangswiderstandsmessung mit Prüfprotokoll',
      'Dokumentation mit Übersichtsplänen und Beschriftung',
    ],
    nutzen: [
      { t: 'Betriebssicherheit', d: 'Eine sauber aufgebaute Verteilung mit Selektivität sorgt dafür, dass bei einem Fehler nur der betroffene Bereich abschaltet und nicht das ganze Gebäude.' },
      { t: 'Schutz für Menschen und Technik', d: 'Blitzschutz und Überspannungsschutz als ein Konzept schützen das Gebäude und empfindliche Elektronik wie PV-Wechselrichter, Server und Steuerungen.' },
      { t: 'Nachweisbar geprüft', d: 'Messwerte und Prüfprotokolle dokumentieren den Zustand der Anlage. Das ist wichtig für Betreiber und Versicherung.' },
    ],
    beispiele: [
      { ort: 'Gewerbe', d: 'Neue Hauptverteilung mit NH-Trennern und Überspannungsschutz für ein Bürogebäude, dazu Unterverteilungen je Etage.' },
      { ort: 'Flachdach mit PV', d: 'Fangeinrichtung auf Betonsockeln mit Trennungsabstand zur PV-Anlage, Fangstangen an den Ecken und Anschluss an die Attika.' },
      { ort: 'Bestand', d: 'Erdungsmessung an allen Ableitungen, Mängel dokumentieren und gezielt nachbessern.' },
    ],
    technik: [
      { t: 'DIN EN 61439', d: 'Niederspannungs-Schaltgerätekombinationen (Verteilerbau)' },
      { t: 'DIN EN 62305 / VDE 0185-305', d: 'Blitzschutz: Planung, Errichtung und Prüfung' },
      { t: 'DIN 18014', d: 'Fundamenterder und Erdungsanlagen' },
      { t: 'DIN VDE 0100-443 / -534', d: 'Schutz bei Überspannungen' },
    ],
    faq: [
      { q: 'Braucht mein Gebäude einen Blitzschutz?', a: 'Das hängt von Bauordnung, Nutzung und Risikobewertung nach DIN EN 62305-2 ab. Bei öffentlichen Gebäuden, größeren Gewerbeobjekten oder auf Wunsch der Versicherung ist er oft vorgeschrieben. Wir prüfen das gemeinsam mit Ihnen.' },
      { q: 'Was passiert mit der Blitzschutzanlage, wenn eine PV-Anlage aufs Dach kommt?', a: 'Die PV-Anlage muss in das Blitzschutzkonzept eingebunden werden, meist mit Trennungsabstand und zusätzlichen Fangstangen. Am besten plant man beides zusammen.' },
      { q: 'Wie oft muss eine Blitzschutzanlage geprüft werden?', a: 'Die Prüfintervalle richten sich nach der Schutzklasse und betragen in der Regel ein bis vier Jahre, dazu kommen Sichtprüfungen. Die genauen Fristen legen wir nach der Bewertung Ihrer Anlage fest.' },
    ],
  },
  {
    slug: 'it-infrastruktur',
    titel: 'IT-Infrastruktur & Kommunikation',
    tags: ['Netzwerk', 'WLAN', 'Telefonie'],
    kurz: 'Strukturierte Netzwerkverkabelung, Netzwerkschränke, WLAN und Telefonanlagen für Büro, Praxis und Zuhause.',
    seoTitle: 'IT-Infrastruktur, Netzwerk & Telefonanlagen in Leverkusen',
    description: 'Netzwerkverkabelung, Netzwerkschränke, WLAN und IP-Telefonanlagen für Gewerbe und Privat in Leverkusen und Umgebung. Geplant zusammen mit der Elektroinstallation, gemessen und dokumentiert.',
    h1: 'Ein Netzwerk, auf das sich alles verlassen kann',
    intro: 'Kameras, Sprechanlage, Telefon, WLAN und Smart Home hängen heute am Netzwerk. Wir planen und installieren die IT-Infrastruktur zusammen mit der Elektroinstallation, damit Leitungen, Netzwerkschrank und Stromversorgung von Anfang an zusammenpassen.',
    umfang: [
      'Strukturierte Netzwerkverkabelung in Kupfer und Glasfaser',
      'Netzwerkschränke mit Patchfeldern, sauberer Kabelführung und Beschriftung',
      'Netzwerk mit VLANs, WLAN und PoE für Kameras, Panels und Zugangspunkte',
      'IP-Telefonanlagen für Büro und Praxis',
      'Messung jeder Datenleitung mit Messprotokoll',
      'Anbindung von Smart Home, Kameras und Sprechanlage an das Netzwerk',
      'Dokumentation mit Patchplan',
    ],
    nutzen: [
      { t: 'Ein Netz für alles', d: 'Kameras, Sprechanlage, Telefon und Smart Home laufen über eine sauber geplante Infrastruktur statt über einzelne Insellösungen.' },
      { t: 'Stabil und schnell', d: 'Gemessene Leitungen und ein durchdachtes WLAN sorgen für stabile Verbindungen in jedem Raum.' },
      { t: 'Übersichtlich', d: 'Beschriftete Patchfelder und ein Patchplan machen spätere Änderungen und Fehlersuche einfach.' },
    ],
    beispiele: [
      { ort: 'Büro', d: 'Netzwerkschrank mit Patchfeldern für 200 Datenanschlüsse, IP-Telefonanlage und WLAN in allen Etagen.' },
      { ort: 'Einfamilienhaus', d: 'Netzwerkdose in jedem Raum, kleiner Netzwerkschrank im Technikraum und WLAN-Zugangspunkte an der Decke.' },
      { ort: 'Praxis', d: 'Getrennte Netze für Praxis-EDV, Gäste-WLAN und Gebäudetechnik, dazu eine IP-Telefonanlage.' },
    ],
    technik: [
      { t: 'DIN EN 50173', d: 'Anwendungsneutrale Kommunikationskabelanlagen' },
      { t: 'DIN EN 50174', d: 'Installation von Kommunikationsverkabelung' },
      { t: 'PoE (IEEE 802.3)', d: 'Stromversorgung über das Netzwerkkabel' },
      { t: 'VLAN (IEEE 802.1Q)', d: 'Getrennte Netze auf einer Infrastruktur' },
    ],
    faq: [
      { q: 'Reicht WLAN nicht aus?', a: 'Für Handy und Laptop oft ja. Kameras, Panels, Zugangspunkte und Arbeitsplätze laufen mit Kabel aber stabiler, und WLAN-Zugangspunkte brauchen selbst eine Netzwerkleitung. Eine Datendose pro Raum lohnt sich fast immer.' },
      { q: 'Kupfer oder Glasfaser?', a: 'Innerhalb einer Etage reicht Kupfer (Cat 6A/7). Zwischen Gebäudeteilen und Etagenverteilern setzen wir Glasfaser ein.' },
      { q: 'Können Sie auch unsere Telefonanlage erneuern?', a: 'Ja. Moderne IP-Telefonanlagen laufen über das Netzwerk und lassen sich mit Handy, Homeoffice und Sprechanlage verbinden.' },
    ],
  },
  {
    slug: 'sicherheitstechnik',
    titel: 'Sicherheitstechnik',
    tags: ['Alarm', 'Video', 'Brandwarnung'],
    kurz: 'Einbruchmelde- und Alarmanlagen, Videoüberwachung, Video-Sprechanlagen sowie Brandwarnanlagen.',
    seoTitle: 'Sicherheitstechnik: Alarmanlagen, Videoüberwachung & Brandwarnanlagen in Leverkusen',
    description: 'Einbruchmelde- und Alarmanlagen, Videoüberwachung, Video-Sprechanlagen und Brandwarnanlagen für Privat und Gewerbe in Leverkusen und Umgebung.',
    h1: 'Sicherheit, die mitdenkt',
    intro: 'Eine Alarmanlage, die Sie aufs Handy informiert, Kameras, die nur das Richtige aufzeichnen, eine Sprechanlage, mit der Sie die Tür von unterwegs öffnen, und eine Brandwarnanlage, die in Wohnhäusern und kleineren Gebäuden im Ernstfall alle warnt. Wir planen und installieren Sicherheitstechnik so, dass alles zusammenspielt.',
    umfang: [
      'Einbruchmelde- und Alarmanlagen, per Funk oder verdrahtet',
      'Bewegungs-, Öffnungs- und Glasbruchmelder, Sirenen und Bedienteile',
      'Alarmierung per App und Anbindung an das Smart Home',
      'Videoüberwachung mit IP-Kameras und Rekorder, Aufzeichnung auf Wunsch lokal',
      'Video-Sprechanlagen mit Innenstation und App',
      'Brandwarnanlagen nach DIN VDE V 0826-2 für Wohnhäuser und kleinere Gebäude',
      'Wartung und regelmäßige Prüfung',
    ],
    nutzen: [
      { t: 'Alles in einem System', d: 'Alarmanlage, Kameras und Licht arbeiten zusammen: Wird ein Alarm ausgelöst, geht das Licht an und Sie bekommen eine Nachricht.' },
      { t: 'Unterwegs im Blick', d: 'Livebild, Türklingel und Alarmmeldungen landen direkt auf Ihrem Handy.' },
      { t: 'Datenschutz mitgedacht', d: 'Kameras richten wir so aus, dass öffentliche Bereiche und Nachbarn nicht erfasst werden. Aufzeichnungen bleiben auf Wunsch im Gebäude.' },
    ],
    beispiele: [
      { ort: 'Einfamilienhaus', d: 'Funk-Alarmanlage mit Öffnungsmeldern an allen Fenstern, Kameras an Eingang und Garten und Video-Sprechanlage mit App.' },
      { ort: 'Gewerbe', d: 'Einbruchmeldeanlage mit mehreren Bereichen, Videoüberwachung von Hof und Lager und Brandwarnanlage für die Büroräume.' },
      { ort: 'Mehrfamilienhaus', d: 'Brandwarnanlage für Treppenhaus und Keller sowie Video-Sprechanlage für alle Wohnungen.' },
    ],
    technik: [
      { t: 'DIN VDE 0833-3', d: 'Gefahrenmeldeanlagen für Einbruch und Überfall' },
      { t: 'DIN EN 50131', d: 'Alarmanlagen: Einbruch- und Überfallmeldeanlagen' },
      { t: 'DIN 14676', d: 'Rauchwarnmelder: Einbau, Betrieb und Instandhaltung' },
      { t: 'DIN VDE V 0826-2', d: 'Brandwarnanlagen' },
    ],
    faq: [
      { q: 'Funk oder Kabel?', a: 'Im Neubau empfehlen wir verdrahtete Melder, sie brauchen keine Batterien. Im Bestand sind moderne Funksysteme eine gute Lösung ohne Stemmarbeiten.' },
      { q: 'Darf ich mein Grundstück mit Kameras überwachen?', a: 'Ihr eigenes Grundstück ja. Öffentliche Wege und Nachbargrundstücke dürfen nicht erfasst werden, und im Gewerbe gelten zusätzliche Regeln der DSGVO. Wir planen die Kameras von Anfang an datenschutzgerecht.' },
      { q: 'Brandwarnanlage oder Brandmeldeanlage?', a: 'Eine Brandwarnanlage warnt die Menschen im Gebäude, zum Beispiel in Wohnhäusern, Kitas oder kleinen Betrieben. Wir errichten Brandwarnanlagen. Brandmeldeanlagen mit Aufschaltung zur Feuerwehr gehören nicht zu unserem Angebot, sie erfordern eine nach DIN 14675 zertifizierte Fachfirma.' },
    ],
    systeme: [
      { name: 'Hikvision', d: 'Videoüberwachung, Video-Sprechanlagen und Alarmsysteme', url: 'https://www.hikvision.com/de/products/Alarm-Products/' },
      { name: 'Acre Security', d: 'Einbruch- und Alarmanlagen, per Funk und verdrahtet', url: 'https://www.acresecurity.com/de/alarm-solutions' },
      { name: 'Siemens Cerberus FIT', d: 'Adressierbares Brandschutzsystem. Für dieses System haben wir ein Herstellerzertifikat von Siemens.', url: 'https://www.siemens.com/de-de/products/cerberus/fit-addressable/' },
    ],
  },
  {
    slug: 'notbeleuchtung',
    titel: 'Notbeleuchtung & Fluchtweglenkung',
    tags: ['DIN EN 50172', 'DIN VDE V 0108'],
    kurz: 'Sicherheits- und Rettungszeichenleuchten, dynamische Fluchtweglenkung und Zentralbatteriesysteme, inklusive Prüfung und Prüfbuch.',
    seoTitle: 'Notbeleuchtung & Fluchtweglenkung in Leverkusen',
    description: 'Planung, Installation und Prüfung von Notbeleuchtung und Fluchtweglenkung: Sicherheitsleuchten, Rettungszeichenleuchten, dynamische Fluchtweglenkung, Zentralbatteriesysteme und Einzelbatterieleuchten für Gewerbe, Praxen und öffentliche Gebäude in Leverkusen und Umgebung.',
    h1: 'Licht, wenn der Strom ausfällt',
    intro: 'Fällt der Strom aus, müssen Fluchtwege beleuchtet bleiben und Notausgänge sichtbar sein. Wir planen und installieren Notbeleuchtung und Fluchtweglenkung mit Zentralbatterie oder Einzelbatterie, nehmen sie in Betrieb und sorgen für die vorgeschriebenen Prüfungen und Nachweise.',
    umfang: [
      'Planung der Sicherheitsbeleuchtung nach Nutzung und Fluchtwegen',
      'Rettungszeichenleuchten und Sicherheitsleuchten',
      'Dynamische Fluchtweglenkung: Rettungszeichen, die ihre Richtung je nach Gefahrenlage ändern',
      'Notstrom- und Batteriesysteme für Sicherheitsbeleuchtung',
      'Zentralbatteriesysteme mit Überwachung jeder einzelnen Leuchte',
      'Einzelbatterieleuchten für kleinere Objekte',
      'Inbetriebnahme, Adressierung und Funktionstest',
      'Regelmäßige Funktions- und Betriebsdauertests',
      'Führen des Prüfbuchs und Dokumentation',
    ],
    nutzen: [
      { t: 'Sicherheit im Ernstfall', d: 'Fluchtwege bleiben beleuchtet und Ausgänge sichtbar, auch wenn der Strom ausfällt.' },
      { t: 'Automatisch überwacht', d: 'Bei Zentralbatteriesystemen meldet jede Leuchte ihren Zustand. Defekte fallen sofort auf und nicht erst bei der nächsten Begehung.' },
      { t: 'Prüfungen im Griff', d: 'Die vorgeschriebenen Tests werden protokolliert und das Prüfbuch ist jederzeit vollständig für Behörde, Brandschutzbeauftragte und Versicherung.' },
    ],
    beispiele: [
      { ort: 'Bürogebäude', d: 'Zentralbatteriesystem mit Rettungszeichenleuchten an allen Ausgängen und Busüberwachung jeder Leuchte.' },
      { ort: 'Praxis', d: 'Einzelbatterieleuchten in Fluren und Treppenhaus mit jährlicher Prüfung.' },
      { ort: 'Bestand', d: 'Bestehende Notbeleuchtung prüfen, Prüfbuch neu aufsetzen und defekte Leuchten tauschen.' },
    ],
    technik: [
      { t: 'DIN EN 1838', d: 'Lichttechnische Anforderungen an die Notbeleuchtung' },
      { t: 'DIN EN 50172 / DIN VDE V 0108-100-1', d: 'Sicherheitsbeleuchtungsanlagen' },
      { t: 'ASR A2.3 / A3.4/7', d: 'Fluchtwege und Sicherheitsbeleuchtung am Arbeitsplatz' },
      { t: 'DIN EN 50171', d: 'Zentrale Stromversorgungssysteme' },
    ],
    faq: [
      { q: 'Wo ist Notbeleuchtung vorgeschrieben?', a: 'Unter anderem in Arbeitsstätten mit erhöhter Gefährdung, Versammlungsstätten, Verkaufsstätten, Beherbergungsbetrieben und vielen Gewerbeobjekten. Maßgeblich sind Bauordnung, Arbeitsstättenrichtlinien und das Brandschutzkonzept.' },
      { q: 'Zentralbatterie oder Einzelbatterie?', a: 'Einzelbatterieleuchten sind für kleinere Objekte günstig und einfach. Ab einer größeren Anzahl Leuchten ist ein Zentralbatteriesystem meist wirtschaftlicher und deutlich einfacher zu prüfen.' },
      { q: 'Was ist eine dynamische Fluchtweglenkung?', a: 'Statt fest in eine Richtung zu zeigen, ändern die Rettungszeichen ihre Richtung je nach Lage, zum Beispiel wenn ein Fluchtweg durch Rauch versperrt ist. Gesteuert wird das über die Zentrale der Notbeleuchtung. Das ist vor allem in großen Gebäuden mit mehreren Fluchtwegen sinnvoll.' },
      { q: 'Wie oft muss die Notbeleuchtung geprüft werden?', a: 'Funktionstests sind in kurzen Abständen vorgeschrieben, ein Betriebsdauertest mindestens einmal im Jahr. Alles wird im Prüfbuch festgehalten. Moderne Zentralbatteriesysteme führen viele Tests automatisch durch.' },
    ],
    systeme: [
      { name: 'Pfrommer', d: 'Notlicht-, Notstrom- und Batteriesysteme', url: 'https://pfrommergmbh.de/' },
      { name: 'INOTEC', d: 'Sicherheitsbeleuchtung und Fluchtweglenkung', url: 'https://www.inotec-licht.de/' },
    ],
  },
];

import { leistungenSq } from './leistungen.sq';
import type { Lang } from '../i18n/config';

export type LeistungL = Leistung & { id: string };
export const getLeistungen = (lang: Lang): LeistungL[] =>
  lang === 'sq' ? leistungenSq : leistungen.map((l) => ({ ...l, id: l.slug }));

// Weiterführende Links für Tags (vom Kunden vorgegeben). Tags ohne Eintrag bleiben reiner Text.
export const tagLinks: Record<string, string> = {
  'Home Assistant': 'https://www.home-assistant.io/',
  BACnet: 'https://www.big-eu.org/de/',
  Modbus: 'https://www.modbus.org/',
  KNX: 'https://www.knx.org/explore-knx/knx-home-building-owners',
  'Gebäudeautomation': 'https://www.phoenixcontact.com/de-de/produkte/gebaeudeautomation#ex-content-transclusion-snippet--1424',
  'Automatizimi i ndërtesave': 'https://www.phoenixcontact.com/de-de/produkte/gebaeudeautomation#ex-content-transclusion-snippet--1424',
};
