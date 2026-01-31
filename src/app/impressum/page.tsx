import { KANZLEI } from "@/lib/constants";

export const metadata = { title: "Impressum | akteneinsicht.io" };

export default function Impressum() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-serif text-3xl font-bold text-foreground mb-8">
        Impressum
      </h1>
      <div className="glass-card rounded-2xl p-6 md:p-8">
        <div className="prose prose-gray max-w-none">
          <h2>Angaben gem&auml;&szlig; &sect; 5 TMG</h2>
          <p>
            {KANZLEI.name}
            <br />
            {KANZLEI.street}
            <br />
            {KANZLEI.postalCode} {KANZLEI.city}
          </p>

          <h2>Kontakt</h2>
          <p>
            Telefon: {KANZLEI.phone}
            <br />
            Telefax: {KANZLEI.fax}
            <br />
            E-Mail: {KANZLEI.email}
          </p>

          <h2>Vertretungsberechtigter Gesch&auml;ftsf&uuml;hrer</h2>
          <p>{KANZLEI.geschaeftsfuehrer}</p>

          <h2>Handelsregister</h2>
          <p>
            Registergericht: Amtsgericht Frankfurt am Main
            <br />
            Registernummer: HRB 131781
          </p>

          <h2>Umsatzsteuer-Identifikationsnummer</h2>
          <p>
            Umsatzsteuer-Identifikationsnummer gem&auml;&szlig; &sect; 27a
            Umsatzsteuergesetz: {KANZLEI.ustIdNr}
          </p>

          <h2>Zust&auml;ndige Kammer</h2>
          <p>
            Rechtsanwaltskammer Frankfurt am Main
            <br />
            Bockenheimer Anlage 36
            <br />
            60322 Frankfurt am Main
            <br />
            Telefon: +49 69 17009801
            <br />
            Website:{" "}
            <a
              href="https://www.rak-ffm.de"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.rak-ffm.de
            </a>
          </p>

          <h2>Berufsbezeichnung und berufsrechtliche Regelungen</h2>
          <p>
            Die Berufsbezeichnung &bdquo;Rechtsanwalt&ldquo; wurde in der
            Bundesrepublik Deutschland verliehen.
          </p>
          <p>Es gelten folgende berufsrechtliche Regelungen:</p>
          <ul>
            <li>Bundesrechtsanwaltsordnung (BRAO)</li>
            <li>
              Berufsordnung f&uuml;r Rechtsanw&auml;lte (BORA)
            </li>
            <li>Fachanwaltsordnung (FAO)</li>
            <li>
              Rechtsanwaltsverg&uuml;tungsgesetz (RVG)
            </li>
            <li>
              Berufsregeln der Rechtsanw&auml;lte der Europ&auml;ischen Union
              (CCBE-Berufsregeln)
            </li>
          </ul>
          <p>
            Die berufsrechtlichen Regelungen k&ouml;nnen &uuml;ber die
            Internetseite der Bundesrechtsanwaltskammer (
            <a
              href="https://www.brak.de"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.brak.de
            </a>
            ) unter &bdquo;Berufsrecht&ldquo; eingesehen werden.
          </p>

          <h2>Berufshaftpflichtversicherung</h2>
          <p>
            {KANZLEI.versicherung}
            <br />
            K&ouml;niginstra&szlig;e 28
            <br />
            80802 M&uuml;nchen
          </p>
          <p>
            Der r&auml;umliche Geltungsbereich der Versicherung erstreckt sich
            auf T&auml;tigkeiten weltweit. Die Versicherungssumme betr&auml;gt{" "}
            {KANZLEI.versicherungsSumme} je Versicherungsfall.
          </p>

          <h2>Vermeidung von Interessenkonflikten</h2>
          <p>
            Gem&auml;&szlig; &sect; 43a Abs. 4 BRAO ist ein Rechtsanwalt
            verpflichtet, keine widerstreitenden Interessen zu vertreten. Vor
            &Uuml;bernahme eines Mandats wird gepr&uuml;ft, ob ein
            Interessenkonflikt gem&auml;&szlig; den berufsrechtlichen
            Vorschriften vorliegt. Sollte ein solcher Konflikt bestehen oder im
            Laufe des Mandats entstehen, wird das Mandat nicht &uuml;bernommen
            bzw. niedergelegt.
          </p>

          <h2>Hinweis zur Online-Streitbeilegung</h2>
          <p>
            Die Europ&auml;ische Kommission stellt eine Plattform zur
            Online-Streitbeilegung (OS) bereit:{" "}
            <a
              href="https://ec.europa.eu/consumers/odr"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://ec.europa.eu/consumers/odr
            </a>
            . Wir sind nicht verpflichtet und nicht bereit, an einem
            Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
            teilzunehmen.
          </p>
        </div>
      </div>
    </div>
  );
}
