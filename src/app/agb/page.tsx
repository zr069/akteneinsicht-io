import { KANZLEI } from "@/lib/constants";

export const metadata = {
  title: "Allgemeine Gesch\u00e4ftsbedingungen | akteneinsicht.io",
};

export default function AGB() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-serif text-3xl font-bold text-foreground mb-8">
        Allgemeine Gesch&auml;ftsbedingungen
      </h1>
      <div className="glass-card rounded-2xl p-6 md:p-8">
        <div className="prose prose-gray max-w-none">
          <h2>&sect; 1 Geltungsbereich</h2>
          <p>
            Diese Allgemeinen Gesch&auml;ftsbedingungen (nachfolgend
            &bdquo;AGB&ldquo;) gelten f&uuml;r alle &uuml;ber die Website
            akteneinsicht.io geschlossenen Vertr&auml;ge zwischen der{" "}
            {KANZLEI.name}, {KANZLEI.street}, {KANZLEI.postalCode}{" "}
            {KANZLEI.city} (nachfolgend &bdquo;Kanzlei&ldquo;) und dem
            Mandanten (nachfolgend &bdquo;Auftraggeber&ldquo;).
          </p>
          <p>
            Abweichende Bedingungen des Auftraggebers werden nicht anerkannt, es
            sei denn, die Kanzlei stimmt ihrer Geltung ausdr&uuml;cklich
            schriftlich zu.
          </p>

          <h2>&sect; 2 Vertragsgegenstand</h2>
          <p>
            Gegenstand des Vertrags ist die anwaltliche Beantragung und
            Durchf&uuml;hrung der Akteneinsicht im Namen und im Auftrag des
            Auftraggebers bei der jeweils zust&auml;ndigen Beh&ouml;rde. Die
            Kanzlei wird hierbei als bevollm&auml;chtigte Rechtsanw&auml;ltin
            t&auml;tig.
          </p>
          <p>
            Der Vertrag kommt durch die Absendung des Antragsformulars auf
            akteneinsicht.io und die erfolgreiche Zahlungsabwicklung zustande.
          </p>

          <h2>&sect; 3 Verg&uuml;tung</h2>
          <p>
            Die Verg&uuml;tung f&uuml;r die Beantragung der Akteneinsicht
            betr&auml;gt insgesamt <strong>107,20 &euro;</strong> (brutto) und
            setzt sich wie folgt zusammen:
          </p>
          <ul>
            <li>
              Verfahrensgeb&uuml;hr gem. Nr. 2507 VV RVG: 60,00 &euro;
            </li>
            <li>
              Auslagenpauschale gem. Nr. 7002 VV RVG: 20,00 &euro;
            </li>
            <li>
              19 % Umsatzsteuer gem. Nr. 7008 VV RVG: 15,20 &euro;
            </li>
            <li>Aktenversendungspauschale: 12,00 &euro;</li>
          </ul>
          <p>
            Etwaige dar&uuml;ber hinausgehende Kopierkosten der Beh&ouml;rde
            k&ouml;nnen gesondert anfallen und werden dem Auftraggeber vorab
            mitgeteilt.
          </p>

          <h2>&sect; 4 Zahlungsbedingungen</h2>
          <p>
            Die Zahlung erfolgt im Voraus &uuml;ber den Zahlungsdienstleister
            Stripe. Die Verg&uuml;tung ist sofort mit Vertragsschluss
            f&auml;llig. Erst nach vollst&auml;ndigem Zahlungseingang wird die
            Kanzlei mit der Bearbeitung des Akteneinsichtsantrags beginnen.
          </p>
          <p>
            Mit der Zahlung erteilt der Auftraggeber zugleich sein
            Einverst&auml;ndnis, dass die Kanzlei unverz&uuml;glich mit der
            Leistungserbringung beginnt.
          </p>

          <h2>&sect; 5 Leistungsumfang</h2>
          <p>Der Leistungsumfang der Kanzlei umfasst:</p>
          <ul>
            <li>
              Pr&uuml;fung der vom Auftraggeber gemachten Angaben auf
              Vollst&auml;ndigkeit
            </li>
            <li>
              Erstellung und &Uuml;bermittlung des Akteneinsichtsantrags an die
              zust&auml;ndige Beh&ouml;rde
            </li>
            <li>
              Kommunikation mit der Beh&ouml;rde im Rahmen des
              Akteneinsichtsverfahrens
            </li>
            <li>
              Weiterleitung der erhaltenen Akten bzw. Aktenkopien an den
              Auftraggeber
            </li>
          </ul>
          <p>
            Die Kanzlei schuldet eine ordnungsgem&auml;&szlig;e anwaltliche
            Bearbeitung, jedoch keinen bestimmten Erfolg. Ein Anspruch auf
            Gew&auml;hrung der Akteneinsicht durch die Beh&ouml;rde wird nicht
            garantiert.
          </p>

          <h2>&sect; 6 Haftung</h2>
          <p>
            Die Kanzlei haftet f&uuml;r Sch&auml;den aus der Verletzung des
            Lebens, des K&ouml;rpers oder der Gesundheit, die auf einer
            fahrl&auml;ssigen oder vors&auml;tzlichen Pflichtverletzung beruhen,
            sowie f&uuml;r sonstige Sch&auml;den, die auf einer
            vors&auml;tzlichen oder grob fahrl&auml;ssigen Pflichtverletzung
            beruhen, unbeschr&auml;nkt.
          </p>
          <p>
            Im &Uuml;brigen ist die Haftung der Kanzlei auf die H&ouml;he der
            Berufshaftpflichtversicherungssumme von{" "}
            {KANZLEI.versicherungsSumme} je Versicherungsfall beschr&auml;nkt.
          </p>

          <h2>&sect; 7 Datenschutz</h2>
          <p>
            Die Kanzlei verarbeitet personenbezogene Daten des Auftraggebers
            ausschlie&szlig;lich im Rahmen der gesetzlichen Bestimmungen.
            N&auml;here Informationen entnehmen Sie bitte unserer{" "}
            <a href="/datenschutz">Datenschutzerkl&auml;rung</a>.
          </p>
          <p>
            Die Kanzlei unterliegt der anwaltlichen Schweigepflicht gem.
            &sect; 43a Abs. 2 BRAO. Alle im Rahmen des Mandats erlangten
            Informationen werden vertraulich behandelt.
          </p>

          <h2>&sect; 8 Schlussbestimmungen</h2>
          <p>
            Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss
            des UN-Kaufrechts. Ist der Auftraggeber Kaufmann, juristische Person
            des &ouml;ffentlichen Rechts oder &ouml;ffentlich-rechtliches
            Sonderverm&ouml;gen, ist Gerichtsstand f&uuml;r alle Streitigkeiten
            aus dem Vertragsverh&auml;ltnis Frankfurt am Main.
          </p>
          <p>
            Sollten einzelne Bestimmungen dieser AGB unwirksam sein oder werden,
            ber&uuml;hrt dies die Wirksamkeit der &uuml;brigen Bestimmungen
            nicht. An die Stelle der unwirksamen Bestimmung tritt eine wirksame
            Regelung, die dem wirtschaftlichen Zweck der unwirksamen Bestimmung
            am n&auml;chsten kommt.
          </p>

          <p className="text-sm text-foreground/40 mt-8">Stand: Januar 2025</p>
        </div>
      </div>
    </div>
  );
}
