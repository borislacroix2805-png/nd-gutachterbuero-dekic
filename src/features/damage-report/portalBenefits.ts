import { CalendarCheck, Clock, FileCheck, ShieldCheck } from 'lucide-react'

/** Was der Kunde davon hat, seine Angaben direkt selbst einzutragen. */
export const portalBenefits = [
  {
    icon: FileCheck,
    title: 'Schneller zum fertigen Gutachten',
    text: 'Je früher alle Angaben vorliegen, desto früher steht Ihr Gutachten – die Grundlage für Reparatur, Regulierung und Ihre weiteren Ansprüche.',
  },
  {
    icon: CalendarCheck,
    title: 'Termin ohne Rückfragen',
    text: 'Wir sehen Schaden und Fahrzeug vorab und melden uns direkt mit einem passenden Terminvorschlag.',
  },
  {
    icon: ShieldCheck,
    title: 'Nichts geht verloren',
    text: 'Ihre Fotos halten den Schaden sofort fest. Ihre Angaben kommen genau so bei uns an, wie Sie sie eintragen.',
  },
  {
    icon: Clock,
    title: 'Wann und wo Sie wollen',
    text: 'Rund um die Uhr vom Smartphone – ohne Warteschleife, auch abends oder am Wochenende.',
  },
]
