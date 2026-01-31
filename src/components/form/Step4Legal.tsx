"use client";

import { useState } from "react";
import { PRICES } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import type { FormData } from "@/types";

interface Step4Props {
  formData: Partial<FormData>;
  onChange: (field: string, value: boolean) => void;
  errors: Record<string, string>;
}

function Modal({
  title,
  content,
  onClose,
}: {
  title: string;
  content: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-foreground/30 backdrop-blur-sm" onClick={onClose} />
      <div className="relative glass-card rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 bg-white/90">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-serif text-xl font-bold text-foreground">{title}</h3>
          <button
            onClick={onClose}
            className="text-foreground/40 hover:text-foreground/70 text-2xl leading-none"
          >
            &times;
          </button>
        </div>
        <div className="text-sm text-foreground/60 leading-relaxed">{content}</div>
      </div>
    </div>
  );
}

export function Step4Legal({ formData, onChange, errors }: Step4Props) {
  const [modal, setModal] = useState<string | null>(null);

  return (
    <div>
      <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
        Rechtliches & Mandatserteilung
      </h2>
      <p className="text-foreground/60 mb-6">
        Bitte lesen und akzeptieren Sie die folgenden Bedingungen.
      </p>

      {/* Preis\u00fcbersicht */}
      <div className="bg-primary/5 rounded-2xl p-6 mb-6">
        <h3 className="font-serif font-bold text-foreground text-lg mb-3">
          Kosten der Akteneinsicht
        </h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-foreground/60">Rechtsanwaltsgeb\u00fchren (RVG)</span>
            <span className="font-semibold text-foreground">
              {formatCurrency(PRICES.rechtsanwaltskosten)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground/60">Aktenversendungspauschale</span>
            <span className="font-semibold text-foreground">
              {formatCurrency(PRICES.aktenversendungspauschale)}
            </span>
          </div>
          <div className="border-t border-primary/20 pt-2 flex justify-between text-base">
            <span className="font-bold text-primary">Gesamtbetrag</span>
            <span className="font-bold text-primary">
              {formatCurrency(PRICES.gesamt)}
            </span>
          </div>
          <p className="text-foreground/40 text-xs mt-2">
            Kopierkosten (nur bei Anfall): Bis 50 Seiten kostenlos, ab 51.
            Seite je {formatCurrency(PRICES.kopierKostenProSeite)}
          </p>
        </div>
      </div>

      {/* Wichtiger Hinweis */}
      <div className="bg-accent/10 border border-accent/20 rounded-xl p-4 mb-6">
        <p className="text-sm text-accent-dark font-semibold">Wichtiger Hinweis</p>
        <p className="text-sm text-foreground/60 mt-1">
          Die Akte wird durch die Beh&ouml;rde eingescannt und Ihnen
          verschl&uuml;sselt per E-Mail zugesandt.
        </p>
      </div>

      {/* Checkboxen */}
      <div className="space-y-4">
        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.privacyAccepted || false}
              onChange={(e) => onChange("privacyAccepted", e.target.checked)}
              className="mt-1 rounded text-primary focus:ring-primary"
            />
            <span className="text-sm">
              Ich habe die{" "}
              <button
                type="button"
                onClick={() => setModal("datenschutz")}
                className="text-primary underline hover:text-primary-light"
              >
                Datenschutzhinweise
              </button>{" "}
              gelesen und akzeptiert.
            </span>
          </label>
          {errors.privacyAccepted && (
            <p className="text-red-600 text-sm mt-1 ml-7">{errors.privacyAccepted}</p>
          )}
        </div>

        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.mandatsvereinbarungAccepted || false}
              onChange={(e) => onChange("mandatsvereinbarungAccepted", e.target.checked)}
              className="mt-1 rounded text-primary focus:ring-primary"
            />
            <span className="text-sm">
              Ich habe die{" "}
              <button
                type="button"
                onClick={() => setModal("mandatsvereinbarung")}
                className="text-primary underline hover:text-primary-light"
              >
                Mandatsvereinbarung
              </button>{" "}
              gelesen und akzeptiert.
            </span>
          </label>
          {errors.mandatsvereinbarungAccepted && (
            <p className="text-red-600 text-sm mt-1 ml-7">
              {errors.mandatsvereinbarungAccepted}
            </p>
          )}
        </div>

        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.mandateAccepted || false}
              onChange={(e) => onChange("mandateAccepted", e.target.checked)}
              className="mt-1 rounded text-primary focus:ring-primary"
            />
            <span className="text-sm">
              Ich erteile der DR. SARAFI Rechtsanwaltsgesellschaft mbH hiermit
              Mandat zur Beantragung der Akteneinsicht in meinem Namen.
            </span>
          </label>
          {errors.mandateAccepted && (
            <p className="text-red-600 text-sm mt-1 ml-7">{errors.mandateAccepted}</p>
          )}
        </div>

        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.powerOfAttorneyAccepted || false}
              onChange={(e) => onChange("powerOfAttorneyAccepted", e.target.checked)}
              className="mt-1 rounded text-primary focus:ring-primary"
            />
            <span className="text-sm">
              Ich erteile hiermit{" "}
              <button
                type="button"
                onClick={() => setModal("vollmacht")}
                className="text-primary underline hover:text-primary-light"
              >
                Vollmacht
              </button>{" "}
              zur Vertretung gegen&uuml;ber der bezeichneten
              Beh&ouml;rde/Institution.
            </span>
          </label>
          {errors.powerOfAttorneyAccepted && (
            <p className="text-red-600 text-sm mt-1 ml-7">
              {errors.powerOfAttorneyAccepted}
            </p>
          )}
        </div>

        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.withdrawalWaiverAccepted || false}
              onChange={(e) => onChange("withdrawalWaiverAccepted", e.target.checked)}
              className="mt-1 rounded text-primary focus:ring-primary"
            />
            <span className="text-sm">
              Ich bin damit einverstanden, dass mit der Ausf&uuml;hrung des
              Auftrags vor Ablauf der Widerrufsfrist begonnen wird und mir
              bekannt ist, dass ich dadurch mein Widerrufsrecht verliere.
            </span>
          </label>
          {errors.withdrawalWaiverAccepted && (
            <p className="text-red-600 text-sm mt-1 ml-7">
              {errors.withdrawalWaiverAccepted}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 p-4 bg-foreground/5 rounded-xl text-sm text-foreground/60">
        Mit Absenden und Bezahlung beauftragen Sie die DR. SARAFI
        Rechtsanwaltsgesellschaft mbH verbindlich mit der Beantragung der
        Akteneinsicht. Es entstehen Kosten in H&ouml;he von{" "}
        {formatCurrency(PRICES.gesamt)} zzgl. ggf. anfallender Kopierkosten.
      </div>

      {/* Modals */}
      {modal === "datenschutz" && (
        <Modal
          title="Datenschutzhinweise"
          onClose={() => setModal(null)}
          content={
            <p>
              Ihre Daten werden ausschlie&szlig;lich zur Bearbeitung Ihres
              Akteneinsichtsantrags verwendet und gem&auml;&szlig; DSGVO
              verarbeitet. Weitere Informationen finden Sie in unserer
              Datenschutzerkl&auml;rung unter akteneinsicht.io/datenschutz.
            </p>
          }
        />
      )}
      {modal === "mandatsvereinbarung" && (
        <Modal
          title="Mandatsvereinbarung"
          onClose={() => setModal(null)}
          content={
            <div className="space-y-3">
              <p>
                Mit der Mandatserteilung beauftragen Sie die DR. SARAFI
                Rechtsanwaltsgesellschaft mbH mit der Beantragung von
                Akteneinsicht bei der von Ihnen bezeichneten Stelle.
              </p>
              <p>
                Die Verg&uuml;tung richtet sich nach dem RVG. Der Gesamtbetrag
                betr&auml;gt {formatCurrency(PRICES.gesamt)} zzgl. ggf.
                anfallender Kopierkosten.
              </p>
              <p>
                Weitere Informationen finden Sie unter
                akteneinsicht.io/mandatsvereinbarung.
              </p>
            </div>
          }
        />
      )}
      {modal === "vollmacht" && (
        <Modal
          title="Vollmacht"
          onClose={() => setModal(null)}
          content={
            <div className="space-y-3">
              <p className="font-bold text-center">V O L L M A C H T</p>
              <p>
                Sie bevollm&auml;chtigen die DR. SARAFI
                Rechtsanwaltsgesellschaft mbH, vertreten durch Rechtsanwalt Dr.
                Nik Sarafi, Sie in der Angelegenheit der Akteneinsicht zu
                vertreten.
              </p>
              <p>Die Vollmacht umfasst insbesondere:</p>
              <ul className="list-disc ml-5 space-y-1">
                <li>Beantragung von Akteneinsicht</li>
                <li>Entgegennahme von Akten und Kopien</li>
                <li>Entgegennahme von Mitteilungen und Bescheiden</li>
                <li>Abgabe von Erkl&auml;rungen</li>
              </ul>
              <p className="text-xs text-foreground/40 mt-4">
                Die Vollmacht wird elektronisch &uuml;ber akteneinsicht.io
                erteilt.
              </p>
            </div>
          }
        />
      )}
    </div>
  );
}
