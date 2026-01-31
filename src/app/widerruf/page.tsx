import { KANZLEI } from "@/lib/constants";

export const metadata = { title: "Widerrufsbelehrung | akteneinsicht.io" };

export default function Widerruf() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-serif text-3xl font-bold text-foreground mb-8">
        Widerrufsbelehrung
      </h1>
      <div className="glass-card rounded-2xl p-6 md:p-8">
        <div className="prose prose-gray max-w-none">
          <h2>Widerrufsrecht</h2>
          <p>
            Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von
            Gr&uuml;nden diesen Vertrag zu widerrufen. Die Widerrufsfrist
            betr&auml;gt vierzehn Tage ab dem Tag des Vertragsschlusses.
          </p>
          <p>
            Um Ihr Widerrufsrecht auszu&uuml;ben, m&uuml;ssen Sie uns (
            {KANZLEI.name}, {KANZLEI.street}, {KANZLEI.postalCode}{" "}
            {KANZLEI.city}, Telefon: {KANZLEI.phone}, E-Mail: {KANZLEI.email})
            mittels einer eindeutigen Erkl&auml;rung (z.&nbsp;B. ein mit der
            Post versandter Brief oder eine E-Mail) &uuml;ber Ihren Entschluss,
            diesen Vertrag zu widerrufen, informieren. Sie k&ouml;nnen
            daf&uuml;r das beigef&uuml;gte Muster-Widerrufsformular verwenden,
            das jedoch nicht vorgeschrieben ist.
          </p>
          <p>
            Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die
            Mitteilung &uuml;ber die Aus&uuml;bung des Widerrufsrechts vor
            Ablauf der Widerrufsfrist absenden.
          </p>

          <h2>Folgen des Widerrufs</h2>
          <p>
            Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen,
            die wir von Ihnen erhalten haben, einschlie&szlig;lich der
            Lieferkosten (mit Ausnahme der zus&auml;tzlichen Kosten, die sich
            daraus ergeben, dass Sie eine andere Art der Lieferung als die von
            uns angebotene, g&uuml;nstigste Standardlieferung gew&auml;hlt
            haben), unverz&uuml;glich und sp&auml;testens binnen vierzehn Tagen
            ab dem Tag zur&uuml;ckzuzahlen, an dem die Mitteilung &uuml;ber
            Ihren Widerruf dieses Vertrags bei uns eingegangen ist. F&uuml;r
            diese R&uuml;ckzahlung verwenden wir dasselbe Zahlungsmittel, das
            Sie bei der urspr&uuml;nglichen Transaktion eingesetzt haben, es sei
            denn, mit Ihnen wurde ausdr&uuml;cklich etwas anderes vereinbart; in
            keinem Fall werden Ihnen wegen dieser R&uuml;ckzahlung Entgelte
            berechnet.
          </p>

          <h2>
            Besonderer Hinweis zum vorzeitigen Erl&ouml;schen des
            Widerrufsrechts
          </h2>
          <p>
            Ihr Widerrufsrecht erlischt vorzeitig, wenn wir die Dienstleistung
            vollst&auml;ndig erbracht haben und mit der Ausf&uuml;hrung der
            Dienstleistung erst begonnen haben, nachdem Sie dazu Ihre
            ausdr&uuml;ckliche Zustimmung gegeben haben und gleichzeitig Ihre
            Kenntnis davon best&auml;tigt haben, dass Sie Ihr Widerrufsrecht bei
            vollst&auml;ndiger Vertragserf&uuml;llung durch uns verlieren
            (&sect; 356 Abs. 4 BGB).
          </p>
          <p>
            Haben Sie verlangt, dass die Dienstleistung w&auml;hrend der
            Widerrufsfrist beginnen soll, so haben Sie uns einen angemessenen
            Betrag zu zahlen, der dem Anteil der bis zu dem Zeitpunkt, zu dem Sie
            uns von der Aus&uuml;bung des Widerrufsrechts hinsichtlich dieses
            Vertrags unterrichten, bereits erbrachten Dienstleistungen im
            Vergleich zum Gesamtumfang der im Vertrag vorgesehenen
            Dienstleistungen entspricht.
          </p>

          <h2>Muster-Widerrufsformular</h2>
          <p>
            (Wenn Sie den Vertrag widerrufen wollen, dann f&uuml;llen Sie bitte
            dieses Formular aus und senden Sie es zur&uuml;ck.)
          </p>
          <div className="bg-foreground/5 border border-foreground/10 rounded-xl p-6 my-4">
            <p>An:</p>
            <p>
              {KANZLEI.name}
              <br />
              {KANZLEI.street}
              <br />
              {KANZLEI.postalCode} {KANZLEI.city}
              <br />
              E-Mail: {KANZLEI.email}
            </p>
            <p>
              Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*)
              abgeschlossenen Vertrag &uuml;ber die Erbringung der folgenden
              Dienstleistung:
            </p>
            <p>
              Beantragung der Akteneinsicht (Aktenzeichen: _______________)
            </p>
            <p>Bestellt am (*) / erhalten am (*):</p>
            <p>Name des/der Verbraucher(s):</p>
            <p>Anschrift des/der Verbraucher(s):</p>
            <p>
              Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf
              Papier):
            </p>
            <p>Datum:</p>
            <p className="text-sm text-foreground/40 mt-4">
              (*) Unzutreffendes streichen.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
