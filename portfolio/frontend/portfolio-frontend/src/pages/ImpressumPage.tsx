import LegalLayout from "@/pages/LegalLayout"
import { SITE_LEGAL, fullAddress } from "@/legal/site"

export default function ImpressumPage() {
  const { ownerName, legalForm, email, phone, vatUid, commercialRegister } =
    SITE_LEGAL

  return (
    <LegalLayout title="Impressum">
      <section>
        <h2>Anbieterin</h2>
        <p>
          <strong>{ownerName}</strong>
          <br />
          {legalForm}
          <br />
          {fullAddress()}
        </p>
      </section>

      <section>
        <h2>Kontakt</h2>
        <p>
          E-Mail:{" "}
          <a href={`mailto:${email}`}>{email}</a>
          {phone ? (
            <>
              <br />
              Telefon: <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
            </>
          ) : null}
        </p>
      </section>

      {vatUid ? (
        <section>
          <h2>UID / MwSt.</h2>
          <p>{vatUid}</p>
        </section>
      ) : (
        <section>
          <h2>UID / MwSt.</h2>
          <p className="text-muted-foreground">
            Sofern nicht ausgewiesen, ist für diese Tätigkeit keine
            Mehrwertsteuer-Identifikationsnummer ausgewiesen oder es liegt keine
            Eintragungspflicht vor. Bitte ergänze in{" "}
            <code className="text-xs bg-muted/50 px-1 rounded">src/legal/site.ts</code>{" "}
            deine UID, falls zutreffend.
          </p>
        </section>
      )}

      {commercialRegister ? (
        <section>
          <h2>Handelsregister</h2>
          <p>{commercialRegister}</p>
        </section>
      ) : null}

      <section>
        <h2>Berufliche Regelungen</h2>
        <p className="text-muted-foreground">
          Die Schweiz kennt je nach Branche unterschiedliche Anforderungen. Als
          Web- und UI/UX-Dienstleisterin gelten die allgemeinen zivilrechtlichen
          Regeln. Zusatzberufe oder anerkannte Titel bitte hier oder in den
          Angaben oben ergänzen, falls relevant.
        </p>
      </section>

      <section>
        <h2>Haftung für Inhalte</h2>
        <p>
          Die Inhalte dieser Website wurden sorgfältig geprüft. Für die
          Richtigkeit, Vollständigkeit und Aktualität übernehme ich jedoch keine
          Gewähr. Als Diensteanbieterin bin ich für eigene Inhalte nach
          anwendbarem schweizerischem Recht verantwortlich.
        </p>
      </section>

      <section>
        <h2>Haftung für Links</h2>
        <p>
          Diese Website kann Verknüpfungen zu externen Websites enthalten. Für
          deren Inhalte sind ausschliesslich die Betreibenden der verlinkten
          Seiten verantwortlich. Zum Zeitpunkt der Verlinkung waren keine
          rechtswidrigen Inhalte erkennbar.
        </p>
      </section>

      <section>
        <h2>Urheberrecht</h2>
        <p>
          Die auf dieser Website veröffentlichten Inhalte, Bilder und Texte
          unterliegen dem schweizerischen Urheberrecht. Jede Nutzung
          ausserhalb der engen Grenzen des Urheberrechts bedarf der vorherigen
          schriftlichen Zustimmung der Rechteinhaberin.
        </p>
      </section>
    </LegalLayout>
  )
}
