import { KANZLEI } from "@/lib/constants";

export const metadata = {
  title: "Datenschutzerkl\u00e4rung | akteneinsicht.io",
};

export default function Datenschutz() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-serif text-3xl font-bold text-foreground mb-8">
        Datenschutzerkl&auml;rung
      </h1>
      <div className="glass-card rounded-2xl p-6 md:p-8">
        <div className="prose prose-gray max-w-none">
          <h2>1. Verantwortlicher</h2>
          <p>
            Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO)
            ist:
          </p>
          <p>
            {KANZLEI.name}
            <br />
            {KANZLEI.street}
            <br />
            {KANZLEI.postalCode} {KANZLEI.city}
            <br />
            Telefon: {KANZLEI.phone}
            <br />
            E-Mail: {KANZLEI.email}
          </p>
          <p>
            Gesch&auml;ftsf&uuml;hrer: {KANZLEI.geschaeftsfuehrer}
          </p>

          <h2>2. Hosting</h2>
          <p>
            Unsere Website wird bei Vercel Inc., 440 N Baxter St, Coppell, TX
            75019, USA (&bdquo;Vercel&ldquo;) gehostet. Wenn Sie unsere Website
            besuchen, werden Ihre personenbezogenen Daten (z.&nbsp;B.
            IP-Adresse) auf den Servern von Vercel verarbeitet. Dies ist
            erforderlich, um die Website auszuliefern, und basiert auf Art. 6
            Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer
            zuverl&auml;ssigen Darstellung unserer Website).
          </p>
          <p>
            Vercel ist unter dem EU-U.S. Data Privacy Framework zertifiziert.
            Weitere Informationen finden Sie in der
            Datenschutzerkl&auml;rung von Vercel unter{" "}
            <a
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://vercel.com/legal/privacy-policy
            </a>
            .
          </p>

          <h2>3. Datenerfassung auf unserer Website</h2>
          <h3>a) Antragsformular</h3>
          <p>
            Wenn Sie &uuml;ber unser Antragsformular einen Antrag auf
            Akteneinsicht stellen, erheben wir folgende Daten:
          </p>
          <ul>
            <li>Vor- und Nachname</li>
            <li>Anschrift</li>
            <li>E-Mail-Adresse</li>
            <li>Aktenzeichen / Angaben zum Verfahren</li>
            <li>Zust&auml;ndige Beh&ouml;rde</li>
          </ul>
          <p>
            Die Verarbeitung dieser Daten erfolgt zum Zweck der
            Mandats&uuml;bernahme und Durchf&uuml;hrung des
            Akteneinsichtsantrags auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO
            (Vertragserf&uuml;llung) sowie Art. 6 Abs. 1 lit. a DSGVO
            (Einwilligung).
          </p>

          <h3>b) Server-Log-Dateien</h3>
          <p>
            Der Hosting-Anbieter erhebt und speichert automatisch Informationen
            in sogenannten Server-Log-Dateien, die Ihr Browser automatisch
            &uuml;bermittelt. Dies sind:
          </p>
          <ul>
            <li>Browsertyp und Browserversion</li>
            <li>Verwendetes Betriebssystem</li>
            <li>Referrer URL</li>
            <li>Hostname des zugreifenden Rechners</li>
            <li>Uhrzeit der Serveranfrage</li>
            <li>IP-Adresse</li>
          </ul>
          <p>
            Eine Zusammenf&uuml;hrung dieser Daten mit anderen Datenquellen
            wird nicht vorgenommen. Die Verarbeitung erfolgt auf Grundlage von
            Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse).
          </p>

          <h2>4. Zahlungsabwicklung</h2>
          <p>
            Die Zahlungsabwicklung erfolgt &uuml;ber Stripe Payments Europe,
            Ltd., 1 Grand Canal Street Lower, Grand Canal Dock, Dublin, Irland
            (&bdquo;Stripe&ldquo;). Im Rahmen der Zahlungsabwicklung werden
            Ihre Zahlungsdaten (z.&nbsp;B. Kreditkartennummer, Bankverbindung)
            direkt an Stripe &uuml;bermittelt und dort verarbeitet.
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO
            (Vertragserf&uuml;llung).
          </p>
          <p>
            Weitere Informationen zum Datenschutz bei Stripe finden Sie unter{" "}
            <a
              href="https://stripe.com/de/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://stripe.com/de/privacy
            </a>
            .
          </p>

          <h2>5. Datenbank</h2>
          <p>
            Zur Speicherung der Antragsdaten verwenden wir Supabase Inc., 970
            Toa Payoh North #07-04, Singapore 318992 (&bdquo;Supabase&ldquo;).
            Die Daten werden verschl&uuml;sselt in einer Datenbank gespeichert.
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO
            (Vertragserf&uuml;llung) sowie Art. 6 Abs. 1 lit. f DSGVO
            (berechtigtes Interesse an einer sicheren Datenspeicherung).
          </p>
          <p>
            Weitere Informationen finden Sie unter{" "}
            <a
              href="https://supabase.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://supabase.com/privacy
            </a>
            .
          </p>

          <h2>6. E-Mail-Versand</h2>
          <p>
            F&uuml;r den Versand von Best&auml;tigungs-E-Mails und
            Statusbenachrichtigungen nutzen wir den Dienst Resend
            (&bdquo;Resend&ldquo;). Im Rahmen der E-Mail-Zustellung werden Ihre
            E-Mail-Adresse und der E-Mail-Inhalt an Resend &uuml;bermittelt.
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO
            (Vertragserf&uuml;llung).
          </p>

          <h2>7. SSL- bzw. TLS-Verschl&uuml;sselung</h2>
          <p>
            Diese Website nutzt aus Sicherheitsgr&uuml;nden und zum Schutz der
            &Uuml;bertragung vertraulicher Inhalte eine SSL- bzw.
            TLS-Verschl&uuml;sselung. Eine verschl&uuml;sselte Verbindung
            erkennen Sie daran, dass die Adresszeile des Browsers von
            &bdquo;http://&ldquo; auf &bdquo;https://&ldquo; wechselt und an
            dem Schloss-Symbol in Ihrer Browserzeile.
          </p>

          <h2>8. Speicherdauer</h2>
          <p>
            Ihre personenbezogenen Daten werden nur so lange gespeichert, wie
            dies f&uuml;r die Erf&uuml;llung des Vertragszwecks erforderlich
            ist oder gesetzliche Aufbewahrungsfristen dies vorsehen.
            Mandatsbezogene Daten werden gem&auml;&szlig; den berufsrechtlichen
            Aufbewahrungspflichten f&uuml;r die Dauer von sechs Jahren nach
            Beendigung des Mandats aufbewahrt. Steuerrechtlich relevante
            Unterlagen werden zehn Jahre aufbewahrt.
          </p>

          <h2>9. Rechte der betroffenen Personen</h2>
          <p>Ihnen stehen nach der DSGVO folgende Rechte zu:</p>
          <ul>
            <li>
              <strong>Auskunftsrecht (Art. 15 DSGVO):</strong> Sie haben das
              Recht, Auskunft &uuml;ber Ihre bei uns gespeicherten
              personenbezogenen Daten zu verlangen.
            </li>
            <li>
              <strong>Recht auf Berichtigung (Art. 16 DSGVO):</strong> Sie haben
              das Recht, die Berichtigung unrichtiger oder die
              Vervollst&auml;ndigung Ihrer bei uns gespeicherten
              personenbezogenen Daten zu verlangen.
            </li>
            <li>
              <strong>Recht auf L&ouml;schung (Art. 17 DSGVO):</strong> Sie
              haben das Recht, die L&ouml;schung Ihrer bei uns gespeicherten
              personenbezogenen Daten zu verlangen, sofern nicht gesetzliche
              Aufbewahrungspflichten entgegenstehen.
            </li>
            <li>
              <strong>
                Recht auf Einschr&auml;nkung der Verarbeitung (Art. 18 DSGVO):
              </strong>{" "}
              Sie haben das Recht, die Einschr&auml;nkung der Verarbeitung Ihrer
              personenbezogenen Daten zu verlangen.
            </li>
            <li>
              <strong>
                Recht auf Daten&uuml;bertragbarkeit (Art. 20 DSGVO):
              </strong>{" "}
              Sie haben das Recht, Ihre personenbezogenen Daten in einem
              strukturierten, g&auml;ngigen und maschinenlesbaren Format zu
              erhalten.
            </li>
            <li>
              <strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Sie haben das
              Recht, jederzeit gegen die Verarbeitung Ihrer personenbezogenen
              Daten Widerspruch einzulegen, sofern die Verarbeitung auf Art. 6
              Abs. 1 lit. f DSGVO beruht.
            </li>
          </ul>
          <p>
            Zur Aus&uuml;bung Ihrer Rechte wenden Sie sich bitte an:{" "}
            {KANZLEI.email}
          </p>

          <h2>10. Beschwerderecht bei einer Aufsichtsbeh&ouml;rde</h2>
          <p>
            Unbeschadet eines anderweitigen verwaltungsrechtlichen oder
            gerichtlichen Rechtsbehelfs steht Ihnen das Recht auf Beschwerde bei
            einer Aufsichtsbeh&ouml;rde zu, wenn Sie der Ansicht sind, dass die
            Verarbeitung Ihrer personenbezogenen Daten gegen die DSGVO
            verst&ouml;&szlig;t. Die f&uuml;r uns zust&auml;ndige
            Aufsichtsbeh&ouml;rde ist:
          </p>
          <p>
            Der Hessische Beauftragte f&uuml;r Datenschutz und
            Informationsfreiheit
            <br />
            Gustav-Stresemann-Ring 1
            <br />
            65189 Wiesbaden
            <br />
            Website:{" "}
            <a
              href="https://datenschutz.hessen.de"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://datenschutz.hessen.de
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
