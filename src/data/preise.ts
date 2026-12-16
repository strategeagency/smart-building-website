// Kalkulationsbasis des Kostenrechners (Richtwerte in Euro, brutto).
// Vor dem Livegang mit dem Kunden abstimmen und bei Bedarf anpassen. Gilt für beide Sprachen.
export const preise = {
  basisFix: 2500,          // Busnetzteil, IP-Schnittstelle, Grundprogrammierung
  basisProM2: 15,          // Busleitung, Verteilerplatz
  funktionen: {
    licht: { proM2: 25, fix: 0 },
    dimmen: { proM2: 30, fix: 0 },
    jalousie: { proM2: 25, fix: 0 },
    heizung: { proM2: 25, fix: 0 },
    app: { proM2: 0, fix: 2500 },
    sicherheit: { proM2: 10, fix: 2500 },
    energie: { proM2: 0, fix: 2500 },
    audio: { proM2: 0, fix: 4500 },
  },
  faktorBestand: 0.75,     // Funk-Nachrüstung statt Busleitung
  spanne: [0.85, 1.25],
};
