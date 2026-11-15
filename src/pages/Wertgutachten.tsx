import { Link } from 'react-router'
import { CalendarDays, Phone } from 'lucide-react'
import { Faq, PageHero } from '../components/PageHero'
import { ContactCta } from '../components/sections/HomeSections'
import { company } from '../content/site'

/*
 * Inhaltlicher Hinweis: Gutachten nach § 23 StVZO (H-Kennzeichen) und § 21 StVZO dürfen nur amtlich anerkannte
 * Sachverständige bzw. Prüfingenieure (TÜV, DEKRA, GTÜ, KÜS …) erstellen – deshalb ausdrücklich abgegrenzt.
 */
export default function Wertgutachten() {
  return (
    <>
      <PageHero
        eyebrow="Leistungen"
        title={
          <>
            Wertgutachten <span className="accent">– wissen, was Ihr Fahrzeug wert ist.</span>
          </>
        }
        lead="Ob Kauf, Verkauf, Versicherung oder Erbschaft: Wir ermitteln den Wert Ihres Fahrzeugs neutral, nachvollziehbar und auf Grundlage einer gründlichen Besichtigung – als Gutachten vom Kfz-Meister."
      >
        <a className="btn btn--primary" href={company.phoneHref}>
          <Phone aria-hidden="true" /> {company.phoneDisplay}
        </a>
        <Link className="btn btn--ghost" to="/kontakt">
          <CalendarDays aria-hidden="true" /> Termin vereinbaren
        </Link>
      </PageHero>

      <section className="section section--ice">
        <div className="container content-grid">
          <article className="prose">
            <h2>Wann ein Wertgutachten sinnvoll ist</h2>
            <ul className="check-list">
              <li>Kauf oder Verkauf eines Gebrauchtwagens – für einen fairen, belegbaren Preis</li>
              <li>Versicherung von Oldtimern, Youngtimern und Liebhaberfahrzeugen</li>
              <li>Erbschaft, Schenkung oder Vermögensaufteilung, etwa bei einer Scheidung</li>
              <li>Fahrzeuge im Betriebsvermögen, zum Beispiel bei Entnahme oder Verkauf</li>
              <li>Beweissicherung des Fahrzeugzustands, bevor ein Schaden überhaupt entsteht</li>
            </ul>

            <h2>Was wir ermitteln</h2>
            <p>
              Je nach Anlass stellen wir den Marktwert (Verkehrswert) oder den Wiederbeschaffungswert fest – also den
              Betrag, der für ein vergleichbares Fahrzeug am Markt zu zahlen wäre. Bei Oldtimern und Liebhaberfahrzeugen
              kann zusätzlich der Wiederherstellungswert eine Rolle spielen. Welcher Wert für Sie der richtige ist, klären
              wir vorab gemeinsam.
            </p>

            <h2>So entsteht der Wert</h2>
            <ul className="check-list">
              <li>Identifikation des Fahrzeugs, Ausstattung und Laufleistung</li>
              <li>Zustand von Karosserie, Lack, Innenraum, Reifen und Technik</li>
              <li>Vorschäden, Reparaturen sowie Wartungs- und Servicenachweise</li>
              <li>Ausführliche Fotodokumentation</li>
              <li>Abgleich mit der aktuellen Marktlage für vergleichbare Fahrzeuge</li>
            </ul>
            <p>
              Das Ergebnis erhalten Sie als schriftliches Gutachten, in dem jeder Schritt nachvollziehbar begründet ist –
              eine belastbare Grundlage für Verhandlungen, Versicherer oder Behörden.
            </p>

            <h2>Bitte bereithalten</h2>
            <p>
              Fahrzeugschein und, falls vorhanden, Fahrzeugbrief, Serviceheft, Rechnungen über Reparaturen oder
              Restaurierungen sowie Belege über Sonderausstattung und Umbauten.
            </p>

            <h2>Häufige Fragen</h2>
            <Faq
              items={[
                {
                  q: 'Reicht nicht eine Online-Bewertung?',
                  a: (
                    <p>
                      Online-Rechner arbeiten mit Durchschnittswerten und kennen den tatsächlichen Zustand Ihres Fahrzeugs
                      nicht. Pflegezustand, Vorschäden, Ausstattung und Historie können den Wert deutlich verändern – das
                      lässt sich nur bei einer Besichtigung feststellen.
                    </p>
                  ),
                },
                {
                  q: 'Ist das Wertgutachten auch ein Gutachten für das H-Kennzeichen?',
                  a: (
                    <p>
                      Nein. Das Gutachten für ein H-Kennzeichen (§ 23 StVZO) darf nur von amtlich anerkannten
                      Prüforganisationen wie TÜV, DEKRA, GTÜ oder KÜS erstellt werden. Unser Wertgutachten dokumentiert
                      Zustand und Wert Ihres Fahrzeugs – zum Beispiel für Ihre Oldtimer-Versicherung.
                    </p>
                  ),
                },
                {
                  q: 'Wie lange ist ein Wertgutachten gültig?',
                  a: (
                    <p>
                      Ein Wertgutachten bildet den Wert zum Zeitpunkt der Besichtigung ab. Da sich Marktpreise und Zustand
                      ändern, verlangen viele Versicherer nach einigen Jahren eine Aktualisierung – maßgeblich sind die
                      Vorgaben Ihres Versicherers.
                    </p>
                  ),
                },
                {
                  q: 'Was kostet ein Wertgutachten?',
                  a: (
                    <p>
                      Das hängt vom Fahrzeug und vom Umfang ab. Rufen Sie uns an – wir nennen Ihnen die Kosten vorab, damit
                      Sie wissen, woran Sie sind.
                    </p>
                  ),
                },
              ]}
            />
          </article>
          <aside className="aside-card" aria-label="Schnellkontakt">
            <h2>Wert ermitteln lassen?</h2>
            <p>Rufen Sie uns an – wir besprechen den Anlass, klären die Kosten und vereinbaren einen Besichtigungstermin.</p>
            <a className="btn btn--primary" href={company.phoneHref}>
              <Phone aria-hidden="true" /> {company.phoneDisplay}
            </a>
            <Link className="btn btn--ghost" to="/kontakt">
              Kontakt
            </Link>
          </aside>
        </div>
      </section>
      <ContactCta
        title={
          <>
            Fahrzeug bewerten lassen? <span className="accent">Wir sind für Sie da.</span>
          </>
        }
      />
    </>
  )
}
