import Link from "next/link";
import { KANZLEI } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative border-t border-foreground/5 bg-foreground text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif font-bold text-lg mb-3 text-white">
              Kontakt
            </h3>
            <p className="text-sm text-white/60 leading-relaxed">
              {KANZLEI.name}
              <br />
              {KANZLEI.street}
              <br />
              {KANZLEI.postalCode} {KANZLEI.city}
              <br />
              <br />
              Tel: {KANZLEI.phone}
              <br />
              Fax: {KANZLEI.fax}
              <br />
              E-Mail: {KANZLEI.email}
            </p>
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg mb-3 text-white">
              Rechtliches
            </h3>
            <ul className="text-sm text-white/60 space-y-2">
              <li>
                <Link href="/impressum" className="hover:text-white transition">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="hover:text-white transition">
                  Datenschutzerkl&auml;rung
                </Link>
              </li>
              <li>
                <Link href="/agb" className="hover:text-white transition">
                  AGB
                </Link>
              </li>
              <li>
                <Link href="/widerruf" className="hover:text-white transition">
                  Widerrufsbelehrung
                </Link>
              </li>
              <li>
                <Link href="/mandatsvereinbarung" className="hover:text-white transition">
                  Mandatsvereinbarung
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg mb-3 text-white">
              Sicherheit
            </h3>
            <ul className="text-sm text-white/60 space-y-2">
              <li>SSL-verschl&uuml;sselte Verbindung</li>
              <li>Sichere Zahlung via Stripe</li>
              <li>DSGVO-konform</li>
              <li>Rechtsanwaltlich gepr&uuml;ft</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-6 text-center text-sm text-white/40">
          &copy; {new Date().getFullYear()} {KANZLEI.name}. Alle Rechte
          vorbehalten.
        </div>
      </div>
    </footer>
  );
}
