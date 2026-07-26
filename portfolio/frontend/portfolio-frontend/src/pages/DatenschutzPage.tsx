import LegalLayout from "@/pages/LegalLayout"
import { SITE_LEGAL, fullAddress } from "@/legal/site"

export default function DatenschutzPage() {
  const { ownerName, email, siteDomain } = SITE_LEGAL

  return (
    <LegalLayout title="Datenschutzerklärung">
      <section>
        <h2>1. Geltungsbereich</h2>
        <p>
          Diese Erklärung gilt für die Website unter{" "}
          <strong>{siteDomain}</strong> (nachfolgend «Website») und beschreibt,
          wie mit personenbezogenen Daten im Einklang mit dem schweizerischen{" "}
          <strong>Datenschutzgesetz (revDSG)</strong> und – soweit anwendbar –
          der Datenschutz-Grundverordnung (DSGVO) der EU umgegangen wird, falls
          du dich aus dem Ausland bewegst oder Dienste EU-weit nutzt.
        </p>
      </section>

      <section>
        <h2>2. Verantwortliche Stelle</h2>
        <p>
          <strong>{ownerName}</strong>
          <br />
          {fullAddress()}
          <br />
          E-Mail: <a href={`mailto:${email}`}>{email}</a>
        </p>
        <p className="text-muted-foreground text-sm">
          Für datenschutzrechtliche Anfragen ist diese Adresse massgebend.
        </p>
      </section>

      <section>
        <h2>3. Welche Daten werden verarbeitet?</h2>
        <h3 className="text-base font-semibold mt-6 mb-2 text-foreground">
          3.1 Aufruf der Website (Hosting, Server-Logdaten)
        </h3>
        <p>
          Beim Besuch der Website werden technisch notwendige Informationen
          kurzzeitig verarbeitet, z. B. IP-Adresse, Datum und Uhrzeit des
          Abrufs, Browsertyp, Referrer. Das geschieht zur Bereitstellung der
          Seite, zur Stabilität und zur IT-Sicherheit.
        </p>
        <p className="text-muted-foreground text-sm mt-2">
          Je nach Hosting-Anbieter können Server in der <strong>Schweiz</strong>, der{" "}
          <strong>EU</strong> oder anderen Ländern stehen. Bitte ergänze in
          dieser Sektion den Namen deines Hosters und den Standort, sobald du
          die Seite produktiv schaltest (z. B. Vercel, Netlify, Hostpoint,
          Cyon).
        </p>

        <h3 className="text-base font-semibold mt-6 mb-2 text-foreground">
          3.2 Kontaktformular
        </h3>
        <p>
          Wenn du das Formular «Kontakt» nutzt, werden die von dir eingegebenen
          Angaben (z. B. Name, E-Mail-Adresse, Betreff, Nachricht) zur
          Bearbeitung deiner Anfrage an den Server übermittelt und dort
          verarbeitet bzw. gespeichert, soweit dies für die Beantwortung nötig
          ist.
        </p>
        <ul>
          <li>
            <strong>Zweck:</strong> Bearbeitung deiner Kontaktanfrage.
          </li>
          <li>
            <strong>Rechtsgrundlage (revDSG):</strong> dein Anliegen stellt
            typischerweise eine vorvertragliche Massnahme dar oder beruht auf
            deiner Einwilligung bzw. deinem berechtigten Interesse an einer
            Antwort.
          </li>
          <li>
            <strong>Speicherdauer:</strong> solange erforderlich für die
            Kommunikation und gesetzliche Aufbewahrungspflichten; danach Löschung
            oder Anonymisierung.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Weitergabe an Dritte</h2>
        <p>
          Eine Weitergabe an Dritte erfolgt nur, wenn dies zur Erbringung der
          Website oder der Kommunikation nötig ist (z. B. Hosting-Provider,
          E-Mail-Versand), gesetzlich vorgeschrieben ist oder du eingewilligt
          hast.
        </p>
      </section>

      <section>
        <h2>5. Datenübermittlung ins Ausland</h2>
        <p>
          Wenn Dienstleister ausserhalb der Schweiz eingesetzt werden (z. B. in
          der EU oder den USA), stellen wir – soweit erforderlich – sicher, dass
          ein angemessenes Datenschutzniveau besteht (z. B. durch Angemessenheitsbeschlüsse,
          Standardvertragsklauseln oder spezifische Garantien). Details hängen
          von deinem konkreten Hosting- und E-Mail-Setup ab.
        </p>
      </section>

      <section>
        <h2>6. Cookies</h2>
        <p>
          Diese Website verwendet nur technisch notwendige Mechanismen, soweit
          für den Betrieb erforderlich. Es werden keine Marketing- oder
          Analyse-Cookies zu Werbezwecken ohne deine Einwilligung eingesetzt.
          Ändert sich das (z. B. Matomo, Google Analytics), ist diese
          Datenschutzerklärung anzupassen und – falls nötig – ein
          Cookie-Banner einzuführen.
        </p>
      </section>

      <section>
        <h2>7. Deine Rechte</h2>
        <p>Im Rahmen des anwendbaren Rechts hast du insbesondere:</p>
        <ul>
          <li>Recht auf Auskunft über bearbeitete Daten,</li>
          <li>Recht auf Berichtigung unrichtiger Daten,</li>
          <li>Recht auf Löschung oder Einschränkung der Bearbeitung,</li>
          <li>
            Recht, der Bearbeitung zu widersprechen, soweit eine
            Rechtsgrundlage dies zulässt,
          </li>
          <li>
            Recht auf Datenübertragbarkeit, soweit die Voraussetzungen erfüllt
            sind.
          </li>
        </ul>
        <p>
          Du kannst dich mit einer Beschwerde an die zuständige
          Datenschutzaufsicht wenden. In der Schweiz ist dies der{" "}
          <a
            href="https://www.edoeb.admin.ch"
            target="_blank"
            rel="noopener noreferrer"
          >
            Eidgenössische Datenschutz- und Öffentlichkeitsbeauftragte (EDÖB)
          </a>
          .
        </p>
      </section>

      <section>
        <h2>8. Sicherheit</h2>
        <p>
          Es werden angemessene technische und organisatorische Massnahmen
          getroffen, um deine Daten vor unbefugtem Zugriff, Verlust oder
          Missbrauch zu schützen. Eine absolute Sicherheit kann im Internet
          jedoch nicht garantiert werden.
        </p>
      </section>

      <section>
        <h2>9. Änderungen</h2>
        <p>
          Diese Datenschutzerklärung kann bei Änderungen der Website oder der
          Rechtslage angepasst werden. Es gilt die jeweils auf der Website
          veröffentlichte Fassung.
        </p>
      </section>
    </LegalLayout>
  )
}
