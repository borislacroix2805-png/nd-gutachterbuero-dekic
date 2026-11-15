/** Routen-Metadaten: Quelle für Navigation, <title>/Description, Prerender und Sitemap. */
export type RouteMeta = { path: string; title: string; description: string; nav?: string }

export const routes = [
  {
    path: '/',
    title: 'ND KFZ Gutachterbüro – Gutachten vom Kfz-Meister in Norddeutschland',
    description:
      'Unfall? Wir kümmern uns. Unabhängige Gutachten vom Kfz-Meister nach Unfall- und Fahrzeugschäden – schnelle Schadenaufnahme, digital, persönlich und regional in Norddeutschland.',
  },
  {
    path: '/unfallgutachten',
    nav: 'Unfallgutachten',
    title: 'Unfallgutachten nach Verkehrsunfall | ND KFZ Gutachterbüro',
    description:
      'Unverschuldeter Unfall? Ein unabhängiges Unfallgutachten dokumentiert Reparaturkosten, Wertminderung und Nutzungsausfall – die Grundlage für Ihre Ansprüche.',
  },
  {
    path: '/schadengutachten',
    nav: 'Schadengutachten',
    title: 'Schadengutachten für Kasko-, Hagel- und Parkschäden | ND KFZ Gutachterbüro',
    description:
      'Schadengutachten und Kurzgutachten für Kasko-, Hagel-, Wild-, Vandalismus- und Parkschäden – neutral, nachvollziehbar und schnell erstellt.',
  },
  {
    path: '/wertgutachten',
    nav: 'Wertgutachten',
    title: 'Wertgutachten für Pkw, Oldtimer & Liebhaberfahrzeuge | ND KFZ Gutachterbüro',
    description:
      'Wertgutachten vom Kfz-Meister: Markt- und Wiederbeschaffungswert für Kauf, Verkauf, Versicherung, Erbschaft oder Scheidung – neutral und nachvollziehbar.',
  },
  {
    path: '/ablauf',
    nav: 'Ablauf',
    title: 'Ablauf: In 3 Schritten zum Kfz-Gutachten | ND KFZ Gutachterbüro',
    description:
      'So einfach geht’s: Schaden erfassen, Begutachtung vor Ort oder bei uns, Gutachten erhalten. Der Ablauf im Überblick – mit Antworten auf häufige Fragen.',
  },
  {
    path: '/ueber-uns',
    nav: 'Über uns',
    title: 'Über uns | ND KFZ Gutachterbüro',
    description:
      'Das ND KFZ Gutachterbüro: Gutachten vom Kfz-Meister in Norddeutschland – unabhängig, persönlich erreichbar und digital organisiert.',
  },
  {
    path: '/wissen',
    nav: 'Wissen',
    title: 'Wissen & Ratgeber nach dem Unfall | ND KFZ Gutachterbüro',
    description:
      'Gutachten oder Kostenvoranschlag? Wer zahlt den Gutachter? Was ist Wertminderung? Verständliche Antworten rund um Kfz-Schaden und Gutachten.',
  },
  {
    path: '/kontakt',
    nav: 'Kontakt',
    title: 'Kontakt | ND KFZ Gutachterbüro',
    description: 'Kontakt zum ND KFZ Gutachterbüro – telefonisch erreichbar für Schadenmeldung und Terminvereinbarung.',
  },
  {
    path: '/schaden-melden',
    nav: 'Schaden melden',
    title: 'Schaden melden | ND KFZ Gutachterbüro',
    description: 'Kfz-Schaden melden: So erreichen Sie uns nach einem Unfall schnell und unkompliziert.',
  },
  {
    path: '/datenschutz',
    nav: 'Datenschutz',
    title: 'Datenschutzerklärung | ND KFZ Gutachterbüro',
    description: 'Datenschutzerklärung des ND KFZ Gutachterbüros.',
  },
  {
    path: '/impressum',
    nav: 'Impressum',
    title: 'Impressum | ND KFZ Gutachterbüro',
    description: 'Impressum des ND KFZ Gutachterbüros.',
  },
] as const satisfies readonly RouteMeta[]

export const notFoundMeta: RouteMeta = {
  path: '/404',
  title: 'Seite nicht gefunden | ND KFZ Gutachterbüro',
  description: 'Die angeforderte Seite wurde nicht gefunden.',
}

export const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/'

export const findRoute = (path: string): RouteMeta =>
  routes.find((r) => r.path === normalizePath(path)) ?? notFoundMeta
