"use client";

import type { FormData } from "@/types";
import { PRICES } from "@/lib/constants";
import {
  formatCurrency,
  formatDate,
  getCategoryLabel,
  getSubcategoryLabel,
  getAuthorityTypeLabel,
  getRoleLabel,
  getSalutationText,
  getTitleText,
} from "@/lib/utils";

interface Step5Props {
  formData: Partial<FormData>;
  onGoToStep: (step: number) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

function SummaryBox({
  title,
  editStep,
  onEdit,
  children,
}: {
  title: string;
  editStep: number;
  onEdit: (step: number) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="glass-card rounded-2xl p-5 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-serif font-bold text-foreground">{title}</h3>
        <button
          type="button"
          onClick={() => onEdit(editStep)}
          className="text-sm text-primary hover:text-primary-light underline"
        >
          Bearbeiten
        </button>
      </div>
      <div className="text-sm text-foreground/60 space-y-1">{children}</div>
    </div>
  );
}

function Row({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex">
      <span className="text-foreground/40 w-40 shrink-0">{label}:</span>
      <span className="font-medium text-foreground/80">{value}</span>
    </div>
  );
}

export function Step5Summary({ formData, onGoToStep, onSubmit, isSubmitting }: Step5Props) {
  const fullName = [
    getSalutationText(formData.salutation || ""),
    getTitleText(formData.title),
    formData.firstName,
    formData.lastName,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div>
      <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
        Zusammenfassung
      </h2>
      <p className="text-foreground/60 mb-6">
        Bitte &uuml;berpr&uuml;fen Sie Ihre Angaben vor der Bezahlung.
      </p>

      <SummaryBox title="Art der Akteneinsicht" editStep={1} onEdit={onGoToStep}>
        <Row label="Kategorie" value={getCategoryLabel(formData.category || "")} />
        {formData.subcategory && (
          <Row label="Verfahrensart" value={getSubcategoryLabel(formData.subcategory)} />
        )}
        {formData.authorityType && (
          <Row label="Beh\u00f6rdentyp" value={getAuthorityTypeLabel(formData.authorityType)} />
        )}
        {formData.dsgvoType && <Row label="Auskunftsart" value={formData.dsgvoType} />}
        {formData.companyName && (
          <Row label="Unternehmen" value={formData.companyName} />
        )}
      </SummaryBox>

      <SummaryBox title="Zust\u00e4ndige Stelle" editStep={2} onEdit={onGoToStep}>
        {formData.authorityName && (
          <Row label="Beh\u00f6rde" value={formData.authorityName} />
        )}
        {formData.authorityCity && (
          <Row label="Stadt" value={formData.authorityCity} />
        )}
        {formData.bundesland && (
          <Row label="Bundesland" value={formData.bundesland} />
        )}
        <Row
          label="Aktenzeichen"
          value={
            formData.caseReferenceUnknown
              ? "Nicht bekannt"
              : formData.caseReference || "Nicht angegeben"
          }
        />
        {formData.roleInCase && (
          <Row label="Rolle" value={getRoleLabel(formData.roleInCase)} />
        )}
        {formData.description && (
          <Row label="Beschreibung" value={formData.description} />
        )}
      </SummaryBox>

      <SummaryBox title="Ihre Daten" editStep={3} onEdit={onGoToStep}>
        <Row label="Name" value={fullName} />
        <Row
          label="Geburtsdatum"
          value={formData.birthDate ? formatDate(formData.birthDate) : undefined}
        />
        <Row label="Geburtsort" value={formData.birthPlace} />
        <Row
          label="Adresse"
          value={`${formData.street}, ${formData.postalCode} ${formData.city}`}
        />
        <Row label="E-Mail" value={formData.email} />
        <Row label="Telefon" value={formData.phone} />
        {formData.nationality && (
          <Row label="Staatsangeh\u00f6rigkeit" value={formData.nationality} />
        )}
      </SummaryBox>

      <SummaryBox title="Kosten" editStep={4} onEdit={onGoToStep}>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Rechtsanwaltsgeb&uuml;hren (RVG)</span>
            <span className="font-semibold">
              {formatCurrency(PRICES.rechtsanwaltskosten)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Aktenversendungspauschale</span>
            <span className="font-semibold">
              {formatCurrency(PRICES.aktenversendungspauschale)}
            </span>
          </div>
          <div className="border-t border-foreground/10 pt-2 flex justify-between text-base">
            <span className="font-bold text-primary">Gesamtbetrag</span>
            <span className="font-bold text-primary">
              {formatCurrency(PRICES.gesamt)}
            </span>
          </div>
        </div>
      </SummaryBox>

      <button
        type="button"
        onClick={onSubmit}
        disabled={isSubmitting}
        className="shimmer-btn w-full mt-6 bg-primary hover:bg-primary-dark text-white py-4 rounded-2xl font-bold text-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
      >
        {isSubmitting
          ? "Wird verarbeitet..."
          : `Jetzt kostenpflichtig beauftragen \u2013 ${formatCurrency(PRICES.gesamt)}`}
      </button>
    </div>
  );
}
