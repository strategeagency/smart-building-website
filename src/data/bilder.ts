// KI-generierte Stimmungsbilder (keine realen Projekte oder Personen).
// Echte Projektfotos später einfach hier austauschen: gleiche Dateinamen in src/assets/bilder/.
import elektro from '../assets/bilder/elektro.jpg';
import knx from '../assets/bilder/knx.jpg';
import dali from '../assets/bilder/dali.jpg';
import homeAssistant from '../assets/bilder/home-assistant.jpg';
import energie from '../assets/bilder/energie.jpg';
import gewerbeBuero from '../assets/bilder/gewerbe-buero.jpg';
import gewerbe from '../assets/bilder/gewerbe.jpg';
import heroAus from '../assets/bilder/hero-aus.jpg';
import heroAn from '../assets/bilder/hero-an.jpg';
import praxisVerteiler from '../assets/praxis/verteiler-knx-efh.jpg';
import praxisFassade from '../assets/praxis/fassade-led-waermepumpe.jpg';
import praxisNshv from '../assets/praxis/hauptverteilung-nh-trenner.jpg';
import praxisRack from '../assets/praxis/netzwerkschrank-patchfelder.jpg';
import praxisInnenstation from '../assets/praxis/video-innenstation.jpg';
import praxisNotlicht from '../assets/praxis/notleuchte-inbetriebnahme.jpg';
import praxisWohnraumRgb from '../assets/praxis/wohnraum-rgb-lichtfugen.jpg';
import praxisLichtvoute from '../assets/praxis/wohnzimmer-lichtvoute.jpg';
import praxisTreppe from '../assets/praxis/wohnraum-treppe-lichtfugen.jpg';

export const leistungBild = {
  elektroinstallation: praxisVerteiler, // echtes Projektfoto
  knx,
  'lichtsteuerung-dali': praxisLichtvoute, // echtes Projektfoto
  'home-assistant': homeAssistant,
  energie: praxisFassade, // echtes Projektfoto
  'gebaeudeautomation-gewerbe': gewerbeBuero,
  'nshv-blitzschutz': praxisNshv, // echtes Projektfoto
  'it-infrastruktur': praxisRack, // echtes Projektfoto
  sicherheitstechnik: praxisInnenstation, // echtes Projektfoto
  notbeleuchtung: praxisNotlicht, // echtes Projektfoto
} as const;

// privat und ueber: echte Projektfotos; gewerbe bleibt KI-Stimmungsbild (noch kein echtes Gewerbefoto)
export const bilder = { privat: praxisWohnraumRgb, gewerbe, heroAus, heroAn, energie, dali, knx, ueber: praxisTreppe };

export const alt = {
  de: {
    elektroinstallation: 'Elektroverteiler mit KNX-Aktoren in einem Einfamilienhaus',
    knx: 'Eleganter KNX-Glastaster an der Wohnzimmerwand',
    'lichtsteuerung-dali': 'Wohnzimmer mit indirekter Lichtvoute über den Vorhängen und Ringleuchte',
    'home-assistant': 'Wandpanel mit Smart-Home-Dashboard im Flur',
    energie: 'Hausfassade mit LED-Lichtkante und Wärmepumpe',
    'gebaeudeautomation-gewerbe': 'Modernes Büro mit zonenweise gesteuerter Beleuchtung',
    'nshv-blitzschutz': 'Hauptverteilung mit Kupfer-Sammelschienen und NH-Lasttrennleisten',
    'it-infrastruktur': 'Netzwerkschrank mit Patchfeldern und sauber geführten Datenkabeln',
    sicherheitstechnik: 'Video-Innenstation der Türkommunikation mit Livebild',
    notbeleuchtung: 'Sicherheitsleuchte an der Decke bei der Inbetriebnahme',
    privat: 'Wohn- und Essbereich mit Lichtfugen in der Decke und farbiger Voute',
    ueber: 'Offener Wohnraum mit Lichtfugen in der Decke und Treppe',
    gewerbe: 'Modernes Geschäftsgebäude zur blauen Stunde',
    hero: 'Modernes Einfamilienhaus in der Abenddämmerung',
  },
  sq: {
    elektroinstallation: 'Kuadër elektrik me aktuatorë KNX në një shtëpi njëfamiljare',
    knx: 'Buton elegant KNX prej xhami në murin e dhomës së ndenjes',
    'lichtsteuerung-dali': 'Dhomë ndenjeje me kornizë drite indirekte mbi perdet dhe llambë unazë',
    'home-assistant': 'Panel muri me dashboard Smart Home në korridor',
    energie: 'Fasadë shtëpie me profil LED dhe pompë nxehtësie',
    'gebaeudeautomation-gewerbe': 'Zyrë moderne me ndriçim të kontrolluar sipas zonave',
    'nshv-blitzschutz': 'Kuadër kryesor me shina bakri dhe ndarës NH',
    'it-infrastruktur': 'Dollap rrjeti me panele patch dhe kabllo të rregulluara',
    sicherheitstechnik: 'Stacion i brendshëm i interfonit me pamje live',
    notbeleuchtung: 'Llambë sigurie në tavan gjatë vënies në punë',
    privat: 'Dhomë ndenjeje dhe ngrënieje me linja drite në tavan dhe kornizë me ngjyrë',
    ueber: 'Hapësirë e hapur banimi me linja drite në tavan dhe shkallë',
    gewerbe: 'Ndërtesë moderne biznesi në orën blu',
    hero: 'Shtëpi moderne njëfamiljare në muzg',
  },
};
