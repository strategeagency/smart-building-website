// Echte Fotos aus der Praxis (vom Kunden geliefert, zugeschnitten ohne Personen und Kundendaten).
// Neue Fotos: Datei nach src/assets/praxis/ legen und hier einen Eintrag ergänzen.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/config';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/praxis/*.jpg', { eager: true });
const img = (name: string) => files[`../assets/praxis/${name}.jpg`].default;

export type PraxisKat = 'verteiler' | 'licht' | 'programmierung' | 'schutz' | 'weiterbildung';

export const kategorien: Record<PraxisKat, { de: string; sq: string }> = {
  verteiler: { de: 'Verteilerbau', sq: 'Kuadro elektrike' },
  licht: { de: 'Licht & Gebäude', sq: 'Ndriçim & ndërtesa' },
  programmierung: { de: 'Programmierung & Bedienung', sq: 'Programim & përdorim' },
  schutz: { de: 'Blitzschutz & Sicherheit', sq: 'Rrufeja & siguria' },
  weiterbildung: { de: 'Weiterbildung', sq: 'Trajnime' },
};

type Eintrag = { id: string; kat: PraxisKat; de: string; sq: string; leistungen: string[] };

const eintraege: Eintrag[] = [
  { id: 'haus-abend-lichtkante', kat: 'licht', de: 'Fertiges Einfamilienhaus am Abend: LED-Lichtkanten, Downlights und Wandleuchten', sq: 'Shtëpi njëfamiljare e përfunduar në mbrëmje: profile LED, spote dhe llamba muri', leistungen: ['lichtsteuerung-dali', 'knx'] },
  { id: 'pool-rgb-beleuchtung', kat: 'licht', de: 'Poolbeleuchtung in RGB, abends per Szene steuerbar', sq: 'Ndriçim RGB për pishinën, i kontrollueshëm me skena në mbrëmje', leistungen: ['lichtsteuerung-dali', 'home-assistant'] },
  { id: 'wohnraum-rgb-lichtfugen', kat: 'licht', de: 'Wohn- und Essbereich mit Lichtfugen, Downlights und farbiger Voute', sq: 'Dhomë ndenjeje dhe ngrënieje me linja drite, spote dhe kornizë me ngjyrë', leistungen: ['lichtsteuerung-dali', 'knx'] },
  { id: 'wandpanel-raffstore-steuerung', kat: 'programmierung', de: 'Wandpanel mit Raffstore-Steuerung für Erdgeschoss, Obergeschoss und Dachgeschoss', sq: 'Panel në mur me kontrollin e grilave për katin përdhes, katin e parë dhe papafingon', leistungen: ['home-assistant', 'knx'] },
  { id: 'verteiler-knx-efh', kat: 'verteiler', de: 'Verteiler mit KNX-Aktoren für ein Einfamilienhaus: Licht, Jalousien und Heizung', sq: 'Kuadër me aktuatorë KNX për një shtëpi njëfamiljare: drita, grila dhe ngrohje', leistungen: ['elektroinstallation', 'knx'] },
  { id: 'wohnzimmer-lichtvoute', kat: 'licht', de: 'Indirekte Lichtvoute über den Vorhängen, dazu eine Ringleuchte', sq: 'Kornizë drite indirekte mbi perdet, me një llambë unazë', leistungen: ['lichtsteuerung-dali'] },
  { id: 'fassade-lichtkante-nacht', kat: 'licht', de: 'Fassade bei Nacht: LED-Lichtkanten betonen die Architektur', sq: 'Fasada natën: profilet LED theksojnë arkitekturën', leistungen: ['lichtsteuerung-dali', 'energie'] },
  { id: 'home-assistant-heizung-tablet', kat: 'programmierung', de: 'Heizungsregelung je Raum auf dem Tablet, mit Temperaturverlauf und Außentemperatur', sq: 'Rregullimi i ngrohjes për çdo dhomë në tablet, me historikun e temperaturës dhe temperaturën e jashtme', leistungen: ['home-assistant', 'knx', 'energie'] },
  { id: 'lichtfugen-treppe-flur', kat: 'licht', de: 'Doppelte Lichtfuge um den Treppenaufgang, dazu Einbauspots', sq: 'Linjë drite e dyfishtë rreth shkallëve, me spote në tavan', leistungen: ['lichtsteuerung-dali'] },
  { id: 'led-voute-wohnbereich', kat: 'licht', de: 'Indirekte LED-Voute im Wohnbereich, dazu ein farbiger Akzent', sq: 'Kornizë LED indirekte në dhomën e ndenjes, me një theks me ngjyrë', leistungen: ['lichtsteuerung-dali'] },
  { id: 'unterverteilung-gewerbe', kat: 'verteiler', de: 'Unterverteilung im Gewerbe mit Überspannungsschutz und KNX-Spannungsversorgung', sq: 'Nënkuadër për biznes me mbrojtje nga mbitensioni dhe furnizim KNX', leistungen: ['elektroinstallation', 'gebaeudeautomation-gewerbe', 'nshv-blitzschutz'] },
  { id: 'fassade-led-waermepumpe', kat: 'licht', de: 'Fassade mit LED-Lichtkante, daneben die Wärmepumpe', sq: 'Fasadë me profil LED, pranë pompa e nxehtësisë', leistungen: ['energie', 'lichtsteuerung-dali'] },
  { id: 'wohnraum-treppe-lichtfugen', kat: 'licht', de: 'Offener Wohnraum mit Lichtfugen in der Decke bis zur Treppe', sq: 'Hapësirë e hapur banimi me linja drite në tavan deri te shkallët', leistungen: ['lichtsteuerung-dali', 'knx'] },
  { id: 'verteiler-wohnhaus-abb', kat: 'verteiler', de: 'Verteiler im Wohnhaus: Klemmenebene, Überspannungsschutz und Fehlerstromschutz sauber gegliedert', sq: 'Kuadër në shtëpi banimi: klema, mbrojtje nga mbitensioni dhe nga rrymat e rrjedhjes, të renditura me kujdes', leistungen: ['elektroinstallation'] },
  { id: 'hauptverteilung-nh-trenner', kat: 'verteiler', de: 'Hauptverteilung mit Kupfer-Sammelschienen, NH-Lasttrennleisten und Überspannungsschutz', sq: 'Kuadër kryesor me shina bakri, ndarës NH dhe mbrojtje nga mbitensioni', leistungen: ['elektroinstallation', 'gebaeudeautomation-gewerbe', 'nshv-blitzschutz'] },
  { id: 'dali2-dimmer-verteiler', kat: 'verteiler', de: 'DALI-2-LED-Dimmer für Farbtemperatur (Tunable White) im Verteiler', sq: 'Dimera LED DALI-2 për temperaturën e ngjyrës (Tunable White) në kuadër', leistungen: ['lichtsteuerung-dali', 'elektroinstallation'] },
  { id: 'unterverteilung-dali-gateway', kat: 'verteiler', de: 'Unterverteilung mit Überspannungsschutz, KNX-Spannungsversorgung und DALI-Gateway', sq: 'Nënkuadër me mbrojtje nga mbitensioni, furnizim KNX dhe gateway DALI', leistungen: ['elektroinstallation', 'gebaeudeautomation-gewerbe', 'nshv-blitzschutz'] },
  { id: 'led-netzteile-montageplatte', kat: 'verteiler', de: 'LED-Netzteile sauber auf Montageplatte, jeder Abgang beschriftet', sq: 'Furnizuesit LED të montuar me kujdes, çdo dalje e etiketuar', leistungen: ['lichtsteuerung-dali', 'elektroinstallation'] },
  { id: 'zaehler-und-knx-verteiler', kat: 'verteiler', de: 'Zählerschrank und KNX-Verteiler mit Kabeltrasse, fertig zur Inbetriebnahme', sq: 'Kuadri i matësit dhe kuadri KNX me kanalinë kabllore, gati për vënie në punë', leistungen: ['elektroinstallation', 'knx'] },
  { id: 'home-assistant-dashboard', kat: 'programmierung', de: 'Eigenes Home-Assistant-Dashboard: Küche mit Licht, Geräten, Rollo und Heizung', sq: 'Dashboard i personalizuar në Home Assistant: kuzhina me dritë, pajisje, grila dhe ngrohje', leistungen: ['home-assistant', 'knx'] },
  { id: 'lichtfugen-wohnraum', kat: 'licht', de: 'Lichtfugen, Einbauspots und indirekte Voute im Wohnraum', sq: 'Linja drite, spote dhe kornizë LED indirekte në dhomën e ndenjes', leistungen: ['lichtsteuerung-dali'] },
  { id: 'ets-einzelraumregelung', kat: 'programmierung', de: 'Programmierung der Einzelraumregelung in der ETS', sq: 'Programimi i rregullimit të ngrohjes për çdo dhomë në ETS', leistungen: ['knx', 'home-assistant'] },
  { id: 'lichtlinien-decke', kat: 'licht', de: 'Lichtlinien und Einbauspots in der Decke, per KNX steuerbar', sq: 'Linja drite dhe spote në tavan, të kontrollueshme me KNX', leistungen: ['lichtsteuerung-dali', 'knx'] },
  { id: 'grossverteiler-objekt', kat: 'verteiler', de: 'Großverteiler im Objektbau mit KNX-Aktoren und sauber rangierter Klemmenebene', sq: 'Kuadër i madh në ndërtim objektesh me aktuatorë KNX dhe klema të rregulluara', leistungen: ['gebaeudeautomation-gewerbe', 'elektroinstallation', 'nshv-blitzschutz'] },
  { id: 'rgb-lichtszene', kat: 'licht', de: 'RGB-Lichtszene bei der Inbetriebnahme', sq: 'Skenë drite RGB gjatë vënies në punë', leistungen: ['lichtsteuerung-dali', 'home-assistant'] },
  { id: 'knx-touchpanel-hotel', kat: 'programmierung', de: 'Inbetriebnahme eines KNX-Touchpanels in einer Hotellobby', sq: 'Vënia në punë e një paneli prekës KNX në hollin e një hoteli', leistungen: ['gebaeudeautomation-gewerbe', 'knx'] },
  { id: 'verteiler-dali-netzteile', kat: 'verteiler', de: 'KNX-Verteiler mit Schalt-, Dimm- und Jalousieaktoren, daneben die LED-Netzteile', sq: 'Kuadër KNX me aktuatorë për ndezje, zbehje dhe grila, pranë furnizuesit LED', leistungen: ['elektroinstallation', 'lichtsteuerung-dali'] },
  { id: 'dali-gateway-parametrierung', kat: 'programmierung', de: 'Parametrierung eines KNX/DALI-Gateways direkt vor Ort', sq: 'Parametrizimi i një gateway KNX/DALI direkt në objekt', leistungen: ['lichtsteuerung-dali', 'knx'] },
  { id: 'kueche-lichtvoute-essbereich', kat: 'licht', de: 'Küche und Essbereich mit Lichtlinie und indirekter Voute', sq: 'Kuzhina dhe zona e ngrënies me linjë drite dhe kornizë indirekte', leistungen: ['lichtsteuerung-dali'] },
  { id: 'treppe-lichtfugen', kat: 'licht', de: 'Treppe mit Stufenbeleuchtung und Lichtfuge in der Decke', sq: 'Shkallë me ndriçim në shkallare dhe linjë drite në tavan', leistungen: ['lichtsteuerung-dali'] },
  { id: 'treppe-wandleuchte', kat: 'licht', de: 'Treppenhaus mit Wandleuchte und Orientierungslicht in den Stufen', sq: 'Shkallë me llambë muri dhe dritë orientimi në shkallare', leistungen: ['lichtsteuerung-dali', 'elektroinstallation'] },
  { id: 'bad-led-nische-spots', kat: 'licht', de: 'Bad mit indirekter Lichtvoute, beleuchteter Nische und Einbauspots', sq: 'Banjo me kornizë drite indirekte, kamare të ndriçuar dhe spote', leistungen: ['lichtsteuerung-dali'] },
  { id: 'kueche-pendelleuchten', kat: 'licht', de: 'Pendelleuchten über dem Esstisch und Spots in der abgehängten Decke', sq: 'Llamba të varura mbi tryezë dhe spote në tavanin e ulur', leistungen: ['lichtsteuerung-dali'] },
  { id: 'knx-aktoren-detail', kat: 'verteiler', de: 'Detail: KNX-Schalt- und Jalousieaktoren, die Busleitung in Grün', sq: 'Detaj: aktuatorë KNX për ndezje dhe grila, kablloja e bus-it në të gjelbër', leistungen: ['knx', 'elektroinstallation'] },
  { id: 'knx-mdt-aktoren', kat: 'verteiler', de: 'KNX-Aktoren in Reihe, jede Leitung beschriftet und sauber aufgelegt', sq: 'Aktuatorë KNX në rresht, çdo kabllo e etiketuar dhe e lidhur me kujdes', leistungen: ['knx', 'elektroinstallation'] },
  { id: 'video-innenstation', kat: 'programmierung', de: 'Video-Innenstation der Türkommunikation mit Livebild und Kontaktliste', sq: 'Stacion video i brendshëm i interfonit me pamje live dhe listë kontaktesh', leistungen: ['home-assistant', 'elektroinstallation', 'sicherheitstechnik'] },
  { id: 'knx-programmierung-restaurant', kat: 'programmierung', de: 'KNX-Programmierung vor Ort in einem Restaurant, mit Plan und Notizen', sq: 'Programim KNX në vend në një restorant, me plan dhe shënime', leistungen: ['gebaeudeautomation-gewerbe', 'knx'] },
  { id: 'knx-programmierung-verteiler', kat: 'programmierung', de: 'Inbetriebnahme direkt am Verteiler mit der ETS', sq: 'Vënia në punë direkt te kuadri me ETS', leistungen: ['knx', 'gebaeudeautomation-gewerbe'] },
  { id: 'home-assistant-konfiguration', kat: 'programmierung', de: 'Home-Assistant-Konfiguration: KNX-Leuchten im Code eingebunden', sq: 'Konfigurimi i Home Assistant: dritat KNX të lidhura në kod', leistungen: ['home-assistant'] },
  { id: 'alarmanlage-vanderbilt-spc', kat: 'schutz', de: 'Einbruchmeldezentrale mit Bewegungsmeldern vor der Montage', sq: 'Qendër alarmi kundër vjedhjes me sensorë lëvizjeje para montimit', leistungen: ['sicherheitstechnik'] },
  { id: 'einbruchmeldeanlage', kat: 'programmierung', de: 'Einrichtung einer Einbruchmeldeanlage', sq: 'Konfigurimi i një sistemi alarmi kundër vjedhjes', leistungen: ['home-assistant', 'gebaeudeautomation-gewerbe', 'sicherheitstechnik'] },
  { id: 'schulung-ip-tuerkommunikation', kat: 'weiterbildung', de: 'Herstellerschulung: IP-Türkommunikation und Telefonie', sq: 'Trajnim nga prodhuesi: interfon IP dhe telefoni', leistungen: ['home-assistant', 'it-infrastruktur', 'sicherheitstechnik'] },
  { id: 'schulung-netzwerk-vlan', kat: 'weiterbildung', de: 'Netzwerk-Schulung: VLAN und Managed Switches', sq: 'Trajnim rrjeti: VLAN dhe switch-e të menaxhueshme', leistungen: ['home-assistant', 'gebaeudeautomation-gewerbe', 'it-infrastruktur'] },
  { id: 'blitzschutz-pv-flachdach', kat: 'schutz', de: 'Blitzschutz auf dem Flachdach, mit Abstand zur PV-Anlage geführt', sq: 'Mbrojtje nga rrufeja në çati të sheshtë, me distancë nga panelet diellore', leistungen: ['nshv-blitzschutz', 'energie'] },
  { id: 'netzwerkschrank-patchfelder', kat: 'verteiler', de: 'Netzwerkschrank mit zehn Patchfeldern und sauber geführten Datenkabeln', sq: 'Dollap rrjeti me dhjetë panele patch dhe kabllo të dhënash të rregulluara', leistungen: ['elektroinstallation', 'it-infrastruktur'] },
  { id: 'fangstange-flachdach', kat: 'schutz', de: 'Fangstange auf Betonsockel an der Dachecke', sq: 'Shufër kapëse mbi bazë betoni në qoshen e çatisë', leistungen: ['nshv-blitzschutz'] },
  { id: 'notlicht-zentrale-safelog', kat: 'schutz', de: 'Zentralbatteriesystem: jede Rettungszeichenleuchte wird einzeln überwacht', sq: 'Sistem me bateri qendrore: çdo shenjë daljeje mbikëqyret veçmas', leistungen: ['notbeleuchtung'] },
  { id: 'fangstangen-kiesdach', kat: 'schutz', de: 'Fangstangen und Fangleitungen auf einem Kiesdach', sq: 'Shufra kapëse dhe përçues në një çati me zhavorr', leistungen: ['nshv-blitzschutz'] },
  { id: 'unterverteilung-buero', kat: 'verteiler', de: 'Unterverteilung im Bürogebäude, fertig montiert und beschriftet', sq: 'Nënkuadër në ndërtesë zyrash, i montuar dhe i etiketuar', leistungen: ['nshv-blitzschutz', 'elektroinstallation'] },
  { id: 'erdungsmessung-messzange', kat: 'schutz', de: 'Erdungsmessung an einer Ableitung mit der Messzange', sq: 'Matja e tokëzimit në një zbritje me pincë matëse', leistungen: ['nshv-blitzschutz'] },
  { id: 'notleuchte-inbetriebnahme', kat: 'schutz', de: 'Sicherheitsleuchte bei der Inbetriebnahme', sq: 'Llambë sigurie gjatë vënies në punë', leistungen: ['notbeleuchtung'] },
  { id: 'blitzschutz-dachausstieg', kat: 'schutz', de: 'Flachdach mit Fangstangen rund um den Dachausstieg', sq: 'Çati e sheshtë me shufra kapëse rreth daljes në çati', leistungen: ['nshv-blitzschutz'] },
  { id: 'blitzschutz-attika-ecke', kat: 'schutz', de: 'Fangleitung an der Attika-Ecke, sauber geführt', sq: 'Përçuesi kapës në qoshen e atikës, i vendosur me kujdes', leistungen: ['nshv-blitzschutz'] },
  { id: 'blitzschutz-attika-ueberfuehrung', kat: 'schutz', de: 'Anschluss der Fangleitung an die Attika-Abdeckung', sq: 'Lidhja e përçuesit kapës me mbulesën e atikës', leistungen: ['nshv-blitzschutz'] },
  { id: 'blitzschutz-kreuzverbinder', kat: 'schutz', de: 'Detail: Kreuzverbinder und Anschluss an das PV-Gestell', sq: 'Detaj: lidhës kryq dhe lidhja me strukturën e paneleve', leistungen: ['nshv-blitzschutz', 'energie'] },
  { id: 'siemens-schulung-knx-hlk', kat: 'weiterbildung', de: 'Siemens-Schulung: KNX für Heizen, Lüften und Kühlen', sq: 'Trajnim Siemens: KNX për ngrohjen, ventilimin dhe ftohjen', leistungen: ['knx', 'gebaeudeautomation-gewerbe'] },
  { id: 'schulung-knx-arbeitsplatz', kat: 'weiterbildung', de: 'KNX-Schulung am Übungsplatz: Licht, Jalousie, Lüftung und Wetterstation', sq: 'Trajnim KNX në vendin e ushtrimeve: drita, grila, ventilim dhe stacion moti', leistungen: ['knx', 'gebaeudeautomation-gewerbe'] },
  { id: 'schulung-knx-ets-topologie', kat: 'weiterbildung', de: 'KNX-Training: Topologie, Linienkoppler und Programmierung in der ETS', sq: 'Trajnim KNX: topologjia, çiftuesit e linjave dhe programimi në ETS', leistungen: ['knx'] },
  { id: 'schulung-knx-logik', kat: 'weiterbildung', de: 'KNX-Training: Logikfunktionen und Tasterparameter', sq: 'Trajnim KNX: funksionet logjike dhe parametrat e butonave', leistungen: ['knx'] },
  { id: 'schulung-hikvision-video', kat: 'weiterbildung', de: 'Herstellerschulung Hikvision: IP-Kameras, Rekorder und PoE-Switch', sq: 'Trajnim nga Hikvision: kamera IP, regjistrues dhe switch PoE', leistungen: ['sicherheitstechnik', 'it-infrastruktur'] },
  { id: 'schulung-lichtsteuerung-demoboard', kat: 'weiterbildung', de: 'Schulung Lichtsteuerung am Demo-Board mit Sensoren und Aktoren', sq: 'Trajnim për kontrollin e dritës në bord demonstrimi me sensorë dhe aktuatorë', leistungen: ['lichtsteuerung-dali'] },
  { id: 'schulung-farbtemperatur-panel', kat: 'weiterbildung', de: 'KNX-Schulung: Farbtemperatur und Präsenzmelder am Trainingsboard', sq: 'Trajnim KNX: temperatura e ngjyrës dhe sensori i prezencës në bordin e trajnimit', leistungen: ['knx', 'lichtsteuerung-dali'] },
  { id: 'schulung-knx-koffer', kat: 'weiterbildung', de: 'KNX-Schulung am Übungskoffer: Linienaufbau und Programmierung', sq: 'Trajnim KNX me valixhen e ushtrimeve: ndërtimi i linjave dhe programimi', leistungen: ['knx', 'gebaeudeautomation-gewerbe'] },
  { id: 'schulung-knx-visualisierung', kat: 'weiterbildung', de: 'Übungsplatz: Visualisierung für Jalousie und Heizung testen', sq: 'Vend ushtrimi: testimi i vizualizimit për grilat dhe ngrohjen', leistungen: ['home-assistant', 'knx'] },
  { id: 'schulung-brandmeldetechnik', kat: 'weiterbildung', de: 'Schulungsraum Brandmeldetechnik mit Zentralen und Meldern', sq: 'Sallë trajnimi për sistemet e alarmit të zjarrit, me qendra dhe sensorë', leistungen: ['gebaeudeautomation-gewerbe', 'sicherheitstechnik'] },
];

export const getPraxis = (lang: Lang) =>
  eintraege.map((e) => ({ id: e.id, kat: e.kat, katLabel: kategorien[e.kat][lang], caption: e[lang], src: img(e.id), leistungen: e.leistungen }));

export const praxisBild = (id: string) => img(id);
