/**
 * Zentrale Unternehmensangaben.
 * Bestätigt vom Auftraggeber (2026-11-15): Name, Inhaber, Rechtsform, Qualifikation (Kfz-Meister, HWK Flensburg),
 * Anschrift, Telefon, E-Mail.
 * Verantwortlicher nach § 18 Abs. 2 MStV: Nikola Dekic.
 * Noch offen (null): USt-IdNr. (wird nachgereicht), Erreichbarkeit (siehe README → „Offene Punkte“).
 * Leere Felder (null) werden auf der Website nicht angezeigt bzw. im Impressum als offen markiert.
 */
export const company = {
  name: 'ND KFZ Gutachterbüro',
  owner: 'Nikola Dekic',
  /** Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV – vom Auftraggeber bestätigt (2026-11-15). */
  contentResponsible: 'Nikola Dekic',
  /** Berufsqualifikation des Inhabers – vom Auftraggeber bestätigt (2026-11-15). */
  qualification: 'Kfz-Meister',
  /** Staat der Verleihung und zuständige Kammer des Meistertitels. */
  qualificationCountry: 'Deutschland',
  chamber: 'Handwerkskammer Flensburg',
  legalName: 'Einzelunternehmen' as string | null, // Rechtsform
  /** USt-IdNr. – wird vom Inhaber nachgereicht. */
  vatId: null as string | null,
  phoneDisplay: '0157 5362 8154',
  phoneHref: 'tel:+4915753628154',
  /** Einzige geschäftliche E-Mail-Adresse – überall über diese Konstante verwenden. */
  email: 'info@nd-kfz-gutachten.de' as string | null,
  street: 'Heikendorfer Weg 48' as string | null,
  city: '24149 Kiel' as string | null,
  openingHours: null as string | null,
  /** true erst setzen, wenn alle obigen Angaben vom Inhaber bestätigt sind. */
  verified: false,
}

/** Einsatzgebiet – Annahme aus der Designvorlage (Raum Kiel), vom Inhaber zu bestätigen. */
export const serviceArea = {
  headline: 'Norddeutschland',
  regions: ['Kiel & Umgebung', 'Schleswig-Holstein', 'Hamburg & Umland'],
  places: ['Kiel', 'Neumünster', 'Rendsburg', 'Eckernförde', 'Plön', 'Lübeck', 'Flensburg', 'Hamburg'],
}

/**
 * Feature-Flag: Die Online-Schadenmeldung nimmt erst echte Daten entgegen, wenn
 * Backend, Datenschutz und Sicherheit umgesetzt sind (VITE_DAMAGE_REPORT_ENABLED=true).
 */
/** Online-Schadenmeldung über das externe Gutachterportal (gutachterportal.net). */
export const damageReportPortalUrl =
  'https://gutachterportal.net/K.htm?VSuh4JBz5wwz3cr38OGhpjfK1SH4O%2BgOkOys0wULkJrpLlomUnPAmTZikcgin0nsy7Y79M%2Ftt4toQJrgna7pdfVOrGiUcl%2BzceIA20WBh9Y%3D'

export const damageReportEnabled = import.meta.env.VITE_DAMAGE_REPORT_ENABLED === 'true'
