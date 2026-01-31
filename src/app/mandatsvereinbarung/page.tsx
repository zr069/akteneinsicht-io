import { KANZLEI } from "@/lib/constants";

export const metadata = {
  title: "Mandatsvereinbarung | akteneinsicht.io",
};

export default function Mandatsvereinbarung() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-serif text-3xl font-bold text-foreground mb-8">
        Mandatsvereinbarung
      </h1>
      <div className="glass-card rounded-2xl p-6 md:p-8">
        <div className="prose prose-gray max-w-none">
          <h2>&sect; 1 Mandatsgegenstand</h2>
          <p>
            Die {KANZLEI.name} (nachfolgend &bdquo;Kanzlei&ldquo;) wird vom
            Auftraggeber (nachfolgend &bdquo;Mandant&ldquo;) mit der
            Beantragung und Durchf&uuml;hrung der Akteneinsicht bei der vom
            Mandanten bezeichneten Beh&ouml;rde beauftragt. Die Kanzlei wird
            hierbei als bevollm&auml;chtigte Rechtsanw&auml;ltin des Mandanten
            t&auml;tig.
          </p>
          <p>
            Das Mandat umfasst die anwaltliche Vertretung im Rahmen des
            Akteneinsichtsverfahrens, insbesondere die Antragstellung, die
            Korrespondenz mit der zust&auml;ndigen Beh&ouml;rde sowie die
            Weiterleitung der Aktenkopien an den Mandanten.
          </p>

          <h2>&sect; 2 Verg&uuml;tung</h2>
          <p>
            Die Verg&uuml;tung richtet sich nach dem
            Rechtsanwaltsverg&uuml;tungsgesetz (RVG) und setzt sich wie folgt
            zusammen:
          </p>
          <table>
            <thead>
              <tr>
                <th>Position</th>
                <th>Betrag</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Verfahrensgeb&uuml;hr gem. Nr. 2507 VV RVG</td>
                <td>60,00 &euro;</td>
              </tr>
              <tr>
                <td>
                  Pauschale f&uuml;r Entgelte f&uuml;r Post- und
                  Telekommunikationsdienstleistungen gem. Nr. 7002 VV RVG
                </td>
                <td>20,00 &euro;</td>
              </tr>
              <tr>
                <td>Zwischensumme (netto)</td>
                <td>80,00 &euro;</td>
              </tr>
              <tr>
                <td>19 % Umsatzsteuer gem. Nr. 7008 VV RVG</td>
                <td>15,20 &euro;</td>
              </tr>
              <tr>
                <td>
                  <strong>Rechtsanwaltskosten (brutto)</strong>
                </td>
                <td>
                  <strong>95,20 &euro;</strong>
                </td>
              </tr>
              <tr>
                <td>Aktenversendungspauschale</td>
                <td>12,00 &euro;</td>
              </tr>
              <tr>
                <td>
                  <strong>Gesamtbetrag</strong>
                </td>
                <td>
                  <strong>107,20 &euro;</strong>
                </td>
              </tr>
            </tbody>
          </table>
          <p>
            Die Zahlung erfolgt im Voraus &uuml;ber den Zahlungsdienstleister
            Stripe. Die Kanzlei beginnt erst nach vollst&auml;ndigem
            Zahlungseingang mit der Bearbeitung.
          </p>

          <h2>&sect; 3 Kopierkosten</h2>
          <p>
            F&uuml;r die Anfertigung von Kopien durch die Beh&ouml;rde
            k&ouml;nnen zus&auml;tzliche Kosten entstehen. Soweit der Umfang der
            Akte 50 Seiten &uuml;bersteigt, werden Kopierkosten in H&ouml;he
            von 0,10 &euro; je Seite ab der 51. Seite berechnet. Die Kanzlei
            wird den Mandanten &uuml;ber etwaige zus&auml;tzliche Kopierkosten
            vorab informieren.
          </p>

          <h2>&sect; 4 Vollmacht</h2>
          <p>
            Der Mandant bevollm&auml;chtigt die Kanzlei, ihn im Rahmen des
            Akteneinsichtsverfahrens gegen&uuml;ber der zust&auml;ndigen
            Beh&ouml;rde zu vertreten. Die Vollmacht umfasst insbesondere:
          </p>
          <ul>
            <li>
              die Antragstellung auf Akteneinsicht im Namen des Mandanten
            </li>
            <li>
              die Entgegennahme von Bescheiden und Mitteilungen der Beh&ouml;rde
            </li>
            <li>die Entgegennahme von Aktenkopien</li>
            <li>
              die F&uuml;hrung der Korrespondenz mit der Beh&ouml;rde
            </li>
          </ul>
          <p>
            Mit dem Absenden des Antragsformulars und der Zahlung erteilt der
            Mandant die Vollmacht zur Vertretung.
          </p>

          <h2>&sect; 5 Pflichten des Mandanten</h2>
          <p>Der Mandant ist verpflichtet:</p>
          <ul>
            <li>
              wahrheitsgem&auml;&szlig;e und vollst&auml;ndige Angaben zu
              machen, insbesondere zu seiner Person, dem Aktenzeichen und der
              zust&auml;ndigen Beh&ouml;rde
            </li>
            <li>
              der Kanzlei alle f&uuml;r die Mandatsbearbeitung relevanten
              Informationen und Unterlagen unverz&uuml;glich zur Verf&uuml;gung
              zu stellen
            </li>
            <li>
              &Auml;nderungen seiner Kontaktdaten (insbesondere Anschrift und
              E-Mail-Adresse) unverz&uuml;glich mitzuteilen
            </li>
          </ul>

          <h2>&sect; 6 Kommunikation</h2>
          <p>
            Die Kommunikation zwischen der Kanzlei und dem Mandanten erfolgt
            vorrangig per E-Mail. Der Mandant erkl&auml;rt sich damit
            einverstanden, dass die Kanzlei ihn an die von ihm angegebene
            E-Mail-Adresse kontaktiert. Die Kanzlei weist darauf hin, dass die
            &Uuml;bermittlung von E-Mails im Internet Sicherheitsl&uuml;cken
            aufweisen kann. Ein l&uuml;ckenloser Schutz der Daten vor dem
            Zugriff durch Dritte ist nicht m&ouml;glich.
          </p>

          <h2>&sect; 7 Datenschutz</h2>
          <p>
            Die Kanzlei verarbeitet die personenbezogenen Daten des Mandanten
            ausschlie&szlig;lich zum Zwecke der Mandatsbearbeitung und unter
            Beachtung der datenschutzrechtlichen Bestimmungen, insbesondere der
            DSGVO. N&auml;here Informationen entnehmen Sie bitte unserer{" "}
            <a href="/datenschutz">Datenschutzerkl&auml;rung</a>.
          </p>
          <p>
            Die Kanzlei unterliegt der anwaltlichen Schweigepflicht
            gem&auml;&szlig; &sect; 43a Abs. 2 BRAO. Alle im Rahmen des Mandats
            erhaltenen Informationen werden streng vertraulich behandelt.
          </p>

          <h2>&sect; 8 K&uuml;ndigung</h2>
          <p>
            Das Mandat kann von beiden Seiten jederzeit gek&uuml;ndigt werden.
            Die K&uuml;ndigung bedarf der Textform (E-Mail ist ausreichend).
          </p>
          <p>
            Bei K&uuml;ndigung durch den Mandanten nach Beginn der
            Leistungserbringung steht der Kanzlei die Verg&uuml;tung f&uuml;r
            die bis zum K&uuml;ndigungszeitpunkt erbrachten Leistungen zu. Eine
            R&uuml;ckerstattung bereits gezahlter Betr&auml;ge erfolgt nur,
            soweit die Kanzlei noch nicht mit der Bearbeitung begonnen hat.
          </p>
          <p>
            Bei K&uuml;ndigung durch die Kanzlei wird der Mandant
            unverz&uuml;glich &uuml;ber die K&uuml;ndigung und deren
            Gr&uuml;nde informiert. Die Kanzlei wird dem Mandanten eine
            angemessene Frist zur Beauftragung eines anderen Rechtsanwalts
            einr&auml;umen.
          </p>

          <p className="text-sm text-foreground/40 mt-8">Stand: Januar 2025</p>
        </div>
      </div>
    </div>
  );
}
