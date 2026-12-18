import { Banknote, CalendarCheck, Camera, Clock, Phone, ShieldCheck } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Steps } from '../components/sections/Steps'
import { DamageReportForm } from '../features/damage-report/DamageReportForm'
import { company, damageReportEnabled, damageReportPortalUrl } from '../content/site'

/** Was der Kunde davon hat, seine Angaben direkt selbst einzutragen. */
const portalBenefits = [
  {
    icon: Banknote,
    title: 'Schneller zu Ihrem Geld',
    text: 'Je früher alle Angaben vorliegen, desto früher steht das Gutachten – und desto früher kann die Versicherung zahlen.',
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

export default function SchadenMelden() {
  return (
    <>
      <PageHero
        eyebrow="Schaden melden"
        title={
          <>
            Schaden melden – <span className="accent">schnell & einfach.</span>
          </>
        }
        lead={
          damageReportEnabled
            ? 'Fotos und Angaben hochladen – wir melden uns schnellstmöglich mit dem nächsten Schritt.'
            : 'Tragen Sie Ihren Schaden in wenigen Minuten selbst ein – mit Fotos, direkt vom Smartphone. Wir melden uns schnellstmöglich.'
        }
        aside={
          <div className="hero-benefits">
            <h2 className="hero-benefits__title">Ihr Vorteil, wenn Sie direkt selbst eintragen</h2>
            <ul>
              {portalBenefits.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <Icon aria-hidden="true" />
                  <div>
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <a className="btn btn--primary" href={damageReportPortalUrl} target="_blank" rel="noopener noreferrer">
          <Camera aria-hidden="true" /> Schaden online melden
        </a>
        <a className="btn btn--ghost" href={company.phoneHref}>
          <Phone aria-hidden="true" /> {company.phoneDisplay}
        </a>
      </PageHero>

      <section className="section section--ice">
        <div className="container content-grid">
          {damageReportEnabled ? (
            <DamageReportForm />
          ) : (
            <article className="prose">
              <h2>So melden Sie Ihren Schaden</h2>
              <p>
                Online über unser Gutachterportal oder telefonisch unter{' '}
                <a href={company.phoneHref}>{company.phoneDisplay}</a>. Halten Sie, wenn möglich, folgende Angaben
                bereit:
              </p>
              <ul className="check-list">
                <li>Fahrzeugschein (Zulassungsbescheinigung Teil I)</li>
                <li>Datum, Ort und kurzer Hergang des Unfalls bzw. Schadens</li>
                <li>Kennzeichen und Versicherung des Unfallgegners, falls bekannt</li>
                <li>Standort des Fahrzeugs und ob es noch fahrbereit ist</li>
                <li>Fotos des Schadens – nah, aus mehreren Blickwinkeln und mit Gesamtansicht</li>
              </ul>
              <div className="notice">
                <p>
                  <strong>Neu: Schaden online melden.</strong> Über unser Gutachterportal übermitteln Sie Angaben und
                  Fotos direkt an uns.
                </p>
                <a
                  className="btn btn--primary"
                  href={damageReportPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Camera aria-hidden="true" /> Schaden online melden
                </a>
              </div>
            </article>
          )}
          <aside className="aside-card" aria-label="Direkter Kontakt">
            <h2>Lieber direkt sprechen?</h2>
            <p>Wir beantworten Ihre Fragen und klären, ob ein Gutachten sinnvoll ist.</p>
            <a className="btn btn--primary" href={company.phoneHref}>
              <Phone aria-hidden="true" /> {company.phoneDisplay}
            </a>
          </aside>
        </div>
      </section>
      <Steps />
    </>
  )
}
