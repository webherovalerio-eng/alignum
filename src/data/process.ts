// Der Weg vom ersten Gespräch bis zum montierten Möbel — vier Schritte.
// Identisch zu <WerkstattZuIhnen> (City-Pages), hier nur ohne Stadt-Bezug
// für Home- und Service-Seiten.
export type ProcessStep = { n: string; title: string; body: string };

export const PROCESS_STEPS: ProcessStep[] = [
  {
    n: "01",
    title: "Erstgespräch & Aufmaß",
    body:
      "Wir kommen kostenlos zu Ihnen, hören zu, vermessen den Raum bis auf den Millimeter und besprechen Ideen, Material und Budget. Als Tischlermeister und Inhaber – persönlich.",
  },
  {
    n: "02",
    title: "Gemeinsame Planung & Skizze",
    body:
      "Aus Ihren Ideen entstehen erst Handskizzen mit Bleistift, auf Wunsch präzise CAD-Pläne mit Renderings. Erst wenn alles passt, geht es in die Fertigung.",
  },
  {
    n: "03",
    title: "Fertigung in unserer Werkstatt",
    body:
      "Gebaut wird in unserer Werkstatt in Edingen-Neckarhausen. Massivholz, traditionelles Schreiner­handwerk – massivholzgerechte Bauweise, bei der das Handwerk im Vordergrund steht.",
  },
  {
    n: "04",
    title: "Lieferung & Montage",
    body:
      "Unser eigenes Montage-Team kommt zu Ihnen. Wir liefern, montieren, justieren und säubern – Sie sehen Ihr Möbel zum ersten Mal in seinem neuen Zuhause.",
  },
];
