import Link from "next/link";
import {
  Scale,
  FileText,
  Shield,
  ListChecks,
  ClipboardEdit,
  Send,
  CheckCircle,
  Building2,
} from "lucide-react";
import { KANZLEI, PRICES } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";

const steps = [
  {
    icon: ListChecks,
    step: "1",
    title: "Behörde auswählen",
    text: "Wählen Sie die Art der Akteneinsicht und geben Sie die zuständige Behörde an.",
  },
  {
    icon: ClipboardEdit,
    step: "2",
    title: "Daten eingeben & bezahlen",
    text: "Füllen Sie das Formular aus und bezahlen Sie sicher per Stripe.",
  },
  {
    icon: Send,
    step: "3",
    title: "Wir beantragen die Akteneinsicht",
    text: "Wir erstellen den Schriftsatz und senden ihn an die zuständige Stelle.",
  },
];

const aktenTypes = [
  {
    icon: Scale,
    title: "Strafverfahren",
    items: [
      "Ermittlungsakte (Staatsanwaltschaft)",
      "Bußgeldakte (Ordnungswidrigkeit)",
      "Gerichtsakte (abgeschlossenes Verfahren)",
    ],
  },
  {
    icon: Building2,
    title: "Behördenakten",
    items: [
      "Führerscheinstelle",
      "Bauamt / Baubehörde",
      "Ausländerbehörde",
      "Jugendamt, Finanzamt, u.v.m.",
    ],
  },
  {
    icon: Shield,
    title: "DSGVO-Auskunft",
    items: [
      "Schufa / Wirtschaftsauskunftei",
      "Versicherungen",
      "Banken & Finanzinstitute",
      "Online-Dienste & Unternehmen",
    ],
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-28 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="animate-reveal">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
              <Scale className="h-4 w-4" />
              Rechtsanwaltlich gepr&uuml;ft &middot; SSL-verschl&uuml;sselt
            </div>
          </div>
          <div className="animate-reveal animate-reveal-delay-1">
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 leading-tight text-foreground tracking-tight">
              Akteneinsicht
              <br />
              <span className="text-primary">online beantragen</span>
            </h1>
          </div>
          <div className="animate-reveal animate-reveal-delay-2">
            <p className="text-xl text-foreground/60 mb-10 max-w-2xl mx-auto leading-relaxed">
              Schnell, sicher und rechtssicher &ndash; durch Ihre
              Rechtsanwaltskanzlei
            </p>
          </div>
          <div className="animate-reveal animate-reveal-delay-3">
            <Link
              href="/antrag"
              className="premium-btn inline-block bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20"
            >
              Jetzt Akteneinsicht beantragen &rarr;
            </Link>
          </div>
          <div className="animate-reveal animate-reveal-delay-4">
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-foreground/50">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-success" />
                Festpreis {formatCurrency(PRICES.gesamt)}
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-success" />
                DSGVO-konform
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* So funktioniert's */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="animate-reveal">
            <h2 className="font-serif text-3xl font-bold text-center text-foreground mb-4 tracking-tight">
              So funktioniert&apos;s
            </h2>
            <p className="text-center text-foreground/50 mb-14 max-w-xl mx-auto">
              In drei einfachen Schritten zur Akteneinsicht
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((item, i) => (
              <div
                key={item.step}
                className={`animate-reveal animate-reveal-delay-${i + 1} glass-card rounded-2xl p-8 text-center group hover:border-primary/20 transition-all duration-300`}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/15 transition-colors duration-300">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="text-xs font-semibold text-accent uppercase tracking-wider mb-2">
                  Schritt {item.step}
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-foreground/60 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preisbox */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4">
          <div className="animate-reveal">
            <h2 className="font-serif text-3xl font-bold text-center text-foreground mb-10 tracking-tight">
              Transparente Kosten
            </h2>
          </div>
          <div className="animate-reveal animate-reveal-delay-1">
            <div className="glass-card rounded-2xl p-8 md:p-10">
              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">
                    Verfahrensgeb&uuml;hr gem. Nr. 4302 Nr. 2 VV RVG
                  </span>
                  <span className="font-semibold text-foreground tabular-nums">
                    {formatCurrency(PRICES.verfahrensgebuehr)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">
                    Auslagenpauschale gem. Nr. 7002 VV RVG
                  </span>
                  <span className="font-semibold text-foreground tabular-nums">
                    {formatCurrency(PRICES.auslagenpauschale)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">
                    19% MwSt. gem. Nr. 7008 VV RVG
                  </span>
                  <span className="font-semibold text-foreground tabular-nums">
                    {formatCurrency(PRICES.mwst)}
                  </span>
                </div>
                <div className="border-t border-foreground/10 pt-4 flex justify-between items-center">
                  <span className="font-semibold text-foreground">
                    Rechtsanwaltskosten
                  </span>
                  <span className="font-semibold text-foreground tabular-nums">
                    {formatCurrency(PRICES.rechtsanwaltskosten)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">
                    Aktenversendungspauschale gem. Nr. 9003 GKG
                  </span>
                  <span className="font-semibold text-foreground tabular-nums">
                    {formatCurrency(PRICES.aktenversendungspauschale)}
                  </span>
                </div>
                <div className="border-t-2 border-primary/20 pt-4 flex justify-between items-center text-lg">
                  <span className="font-bold text-primary">Gesamtkosten</span>
                  <span className="font-bold text-primary tabular-nums">
                    {formatCurrency(PRICES.gesamt)}
                  </span>
                </div>
              </div>
              <div className="mt-8 bg-primary/5 rounded-xl p-5 text-sm">
                <p className="font-semibold text-primary mb-1">
                  Keine versteckten Kosten
                </p>
                <p className="text-foreground/60 leading-relaxed">
                  Kopierkosten gem. Nr. 7000 VV RVG: Bis 50 Seiten kostenlos, ab
                  Seite 51 je {formatCurrency(PRICES.kopierKostenProSeite)} (nur
                  bei Anfall).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Für welche Akten? */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="animate-reveal">
            <h2 className="font-serif text-3xl font-bold text-center text-foreground mb-14 tracking-tight">
              F&uuml;r welche Akten?
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {aktenTypes.map((card, i) => (
              <div
                key={card.title}
                className={`animate-reveal animate-reveal-delay-${i + 1} glass-card rounded-2xl p-8 group hover:border-primary/20 transition-all duration-300 h-full`}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-colors duration-300">
                  <card.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-4">
                  {card.title}
                </h3>
                <ul className="space-y-2.5 text-sm text-foreground/60">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <FileText className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="animate-reveal animate-reveal-delay-4">
            <div className="text-center mt-12">
              <Link
                href="/antrag"
                className="premium-btn inline-block bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-xl font-semibold shadow-sm"
              >
                Jetzt Akteneinsicht beantragen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Über die Kanzlei */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="animate-reveal">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6 tracking-tight">
              &Uuml;ber die Kanzlei
            </h2>
          </div>
          <div className="animate-reveal animate-reveal-delay-1">
            <p className="text-foreground/60 leading-relaxed mb-4">
              Die {KANZLEI.name} mit Sitz in {KANZLEI.city} ist eine auf
              verschiedene Rechtsgebiete spezialisierte Rechtsanwaltsgesellschaft
              unter Leitung von {KANZLEI.geschaeftsfuehrer}.
            </p>
          </div>
          <div className="animate-reveal animate-reveal-delay-2">
            <p className="text-foreground/60 leading-relaxed mb-8">
              Mit akteneinsicht.io bieten wir Ihnen einen schnellen und
              unkomplizierten Weg, Akteneinsicht bei Beh&ouml;rden und Gerichten
              zu beantragen &ndash; rechtssicher und zum Festpreis.
            </p>
          </div>
          <div className="animate-reveal animate-reveal-delay-3">
            <div className="flex flex-wrap justify-center gap-3 text-sm">
              <span className="glass-card px-4 py-2 rounded-full text-foreground/70">
                Berufshaftpflicht: {KANZLEI.versicherungsSumme}
              </span>
              <span className="glass-card px-4 py-2 rounded-full text-foreground/70">
                RAK Frankfurt am Main
              </span>
              <span className="glass-card px-4 py-2 rounded-full text-foreground/70">
                HRB 131781
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
