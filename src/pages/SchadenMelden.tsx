import { Camera, Clock, FileCheck, Images, Phone, Timer } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Steps } from '../components/sections/Steps'
import { DamageReportForm } from '../features/damage-report/DamageReportForm'
import { company, damageReportEnabled, damageReportPortalUrl } from '../content/site'

const portalBenefits = [
  {
    icon: Timer,
    title: 'Schneller zum Termin',
    text: 'Alle Angaben liegen uns sofort vor. Rückfragen und Telefon-Pingpong entfallen – wir melden uns direkt mit einem Terminvorschlag.',
  },
  {
    icon: Images,
    title: 'Fotos von Anfang an dabei',
    text: 'Anhand Ihrer Bilder verschaffen wir uns schon vor der Besichtigung einen ersten Überblick und wissen, was zu tun ist.',
  },
  {
    icon: FileCheck,
    title: 'Vollständig und ohne Übertragungsfehler',
    text: 'Ihre Angaben landen genau so bei uns, wie Sie sie eingetragen haben – nichts wird mündlich weitergegeben oder abgeschrieben.',
  },
  {
    icon: Clock,
    title: 'Rund um die Uhr',
    text: 'Melden Sie Ihren Schaden, wann es Ihnen passt – auch abends oder am Wochenende, bequem vom Smartphone.',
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
            : 'Online über unser Gutachterportal oder telefonisch – wir melden uns schnellstmöglich und vereinbaren einen Termin zur Besichtigung.'
        }
      >
        <a className="btn btn--primary" href={company.phoneHref}>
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
      <section className="section section--petrol" aria-labelledby="portal-benefits-title">
        <div className="container">
          <p className="eyebrow">Online-Schadenmeldung</p>
          <h2 id="portal-benefits-title" className="h2 portal-benefits__title">
            Ihre Vorteile, wenn Sie <span className="accent">selbst eintragen.</span>
          </h2>
          <ul className="portal-benefits">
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
          <a
            className="btn btn--primary portal-benefits__cta"
            href={damageReportPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Camera aria-hidden="true" /> Schaden online melden
          </a>
        </div>
      </section>
      <Steps />
    </>
  )
}
