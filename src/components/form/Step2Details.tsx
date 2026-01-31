"use client";

import type { FormData } from "@/types";
import { BUNDESLAENDER } from "@/types";

interface Step2Props {
  formData: Partial<FormData>;
  onChange: (field: string, value: string | string[] | boolean) => void;
  errors: Record<string, string>;
}

const authorityTypes = [
  { value: "fahrerlaubnisbehoerde", label: "Fahrerlaubnisbeh\u00f6rde / F\u00fchrerscheinstelle" },
  { value: "bauamt", label: "Bauamt / Baubeh\u00f6rde" },
  { value: "gluecksspielbehoerde", label: "Gl\u00fccksspielbeh\u00f6rde" },
  { value: "auslaenderbehoerde", label: "Ausl\u00e4nderbeh\u00f6rde" },
  { value: "jugendamt", label: "Jugendamt" },
  { value: "finanzamt", label: "Finanzamt" },
  { value: "jobcenter", label: "Jobcenter / Agentur f\u00fcr Arbeit" },
  { value: "sozialamt", label: "Sozialamt" },
  { value: "gesundheitsamt", label: "Gesundheitsamt" },
  { value: "gewerbeamt", label: "Gewerbeamt" },
  { value: "ordnungsamt", label: "Ordnungsamt" },
  { value: "polizei", label: "Polizei" },
  { value: "standesamt", label: "Standesamt" },
  { value: "schulamt", label: "Schulamt" },
  { value: "umweltamt", label: "Umweltamt" },
  { value: "sonstige", label: "Sonstige Beh\u00f6rde" },
];

const dsgvoTypes = [
  { value: "schufa", label: "Schufa / Wirtschaftsauskunftei" },
  { value: "versicherung", label: "Versicherung" },
  { value: "bank", label: "Bank / Finanzinstitut" },
  { value: "arbeitgeber", label: "Arbeitgeber" },
  { value: "online_dienst", label: "Online-Dienst / Plattform" },
  { value: "sonstiges", label: "Sonstiges Unternehmen" },
];

const dsgvoDataOptions = [
  { value: "alle_daten", label: "Alle gespeicherten personenbezogenen Daten" },
  { value: "herkunft", label: "Herkunft der Daten" },
  { value: "empfaenger", label: "Empf\u00e4nger der Daten" },
  { value: "zweck", label: "Zweck der Verarbeitung" },
  { value: "loeschung", label: "L\u00f6schung der Daten beantragen" },
];

function FieldError({ error }: { error?: string }) {
  if (!error) return null;
  return <p className="text-red-600 text-sm mt-1">{error}</p>;
}

function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-sm font-medium text-foreground/70 mb-1">
      {children}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  );
}

function Input({
  label,
  name,
  value,
  onChange,
  error,
  required,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  value: string;
  onChange: (field: string, value: string) => void;
  error?: string;
  required?: boolean;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <Label required={required}>{label}</Label>
      <input
        type={type}
        value={value || ""}
        onChange={(e) => onChange(name, e.target.value)}
        placeholder={placeholder}
        className={`w-full px-3 py-2.5 border rounded-xl bg-white/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition ${
          error ? "border-red-500" : "border-foreground/15"
        }`}
      />
      <FieldError error={error} />
    </div>
  );
}

function Select({
  label,
  name,
  value,
  options,
  onChange,
  error,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (field: string, value: string) => void;
  error?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <Label required={required}>{label}</Label>
      <select
        value={value || ""}
        onChange={(e) => onChange(name, e.target.value)}
        className={`w-full px-3 py-2.5 border rounded-xl bg-white/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition ${
          error ? "border-red-500" : "border-foreground/15"
        }`}
      >
        <option value="">{placeholder || "Bitte w\u00e4hlen..."}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <FieldError error={error} />
    </div>
  );
}

function StrafverfahrenForm({ formData, onChange, errors }: Step2Props) {
  return (
    <div className="space-y-4">
      <div>
        <Label required>Art des Verfahrens</Label>
        <div className="space-y-2">
          {[
            { value: "ermittlungsverfahren", label: "Ermittlungsverfahren (Staatsanwaltschaft)" },
            { value: "bussgeldverfahren", label: "Bu\u00dfgeldverfahren (Ordnungswidrigkeit)" },
            { value: "gerichtsakte", label: "Gerichtsakte (abgeschlossenes Verfahren)" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition ${
                formData.subcategory === opt.value
                  ? "border-primary bg-primary/5"
                  : "border-foreground/10 hover:border-foreground/20"
              }`}
            >
              <input
                type="radio"
                name="subcategory"
                value={opt.value}
                checked={formData.subcategory === opt.value}
                onChange={(e) => onChange("subcategory", e.target.value)}
                className="text-primary focus:ring-primary"
              />
              <span className="text-sm">{opt.label}</span>
            </label>
          ))}
        </div>
        <FieldError error={errors.subcategory} />
      </div>

      <Select
        label="Bundesland"
        name="bundesland"
        value={formData.bundesland || ""}
        options={BUNDESLAENDER.map((b) => ({ value: b, label: b }))}
        onChange={onChange}
        error={errors.bundesland}
        required
      />

      <Input
        label="Stadt/Ort der zust\u00e4ndigen Stelle"
        name="authorityCity"
        value={formData.authorityCity || ""}
        onChange={onChange}
        error={errors.authorityCity}
        required
        placeholder="z.B. Frankfurt am Main"
      />

      <Input
        label="Zust\u00e4ndige Beh\u00f6rde"
        name="authorityName"
        value={formData.authorityName || ""}
        onChange={onChange}
        error={errors.authorityName}
        required
        placeholder="z.B. Staatsanwaltschaft Frankfurt am Main"
      />

      <div>
        <Input
          label="Aktenzeichen"
          name="caseReference"
          value={formData.caseReference || ""}
          onChange={onChange}
          error={errors.caseReference}
          placeholder="z.B. 123 Js 456/25"
        />
        <label className="flex items-center gap-2 mt-2 text-sm text-foreground/60">
          <input
            type="checkbox"
            checked={formData.caseReferenceUnknown || false}
            onChange={(e) => onChange("caseReferenceUnknown", e.target.checked)}
            className="rounded text-primary focus:ring-primary"
          />
          Aktenzeichen ist mir nicht bekannt
        </label>
      </div>

      <div>
        <Label required>Rolle im Verfahren</Label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {[
            { value: "beschuldigter", label: "Beschuldigter" },
            { value: "zeuge", label: "Zeuge" },
            { value: "geschaedigter", label: "Gesch\u00e4digter" },
            { value: "nebenklaeger", label: "Nebenkl\u00e4ger" },
            { value: "sonstiges", label: "Sonstiges" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`flex items-center gap-2 p-2.5 border rounded-xl cursor-pointer text-sm transition ${
                formData.roleInCase === opt.value
                  ? "border-primary bg-primary/5"
                  : "border-foreground/10 hover:border-foreground/20"
              }`}
            >
              <input
                type="radio"
                name="roleInCase"
                value={opt.value}
                checked={formData.roleInCase === opt.value}
                onChange={(e) => onChange("roleInCase", e.target.value)}
                className="text-primary focus:ring-primary"
              />
              {opt.label}
            </label>
          ))}
        </div>
        <FieldError error={errors.roleInCase} />
      </div>
    </div>
  );
}

function BehoerdenakteForm({ formData, onChange, errors }: Step2Props) {
  return (
    <div className="space-y-4">
      <Select
        label="Beh\u00f6rdentyp"
        name="authorityType"
        value={formData.authorityType || ""}
        options={authorityTypes}
        onChange={onChange}
        error={errors.authorityType}
        required
      />

      {formData.authorityType === "sonstige" && (
        <Input
          label="Bezeichnung der Beh\u00f6rde"
          name="authorityTypeOther"
          value={formData.authorityTypeOther || ""}
          onChange={onChange}
          required
          placeholder="z.B. Zollamt"
        />
      )}

      <Select
        label="Bundesland"
        name="bundesland"
        value={formData.bundesland || ""}
        options={BUNDESLAENDER.map((b) => ({ value: b, label: b }))}
        onChange={onChange}
        error={errors.bundesland}
        required
      />

      <Input
        label="Stadt/Gemeinde der Beh\u00f6rde"
        name="authorityCity"
        value={formData.authorityCity || ""}
        onChange={onChange}
        error={errors.authorityCity}
        required
        placeholder="z.B. Frankfurt am Main"
      />

      <Input
        label="Aktenzeichen / Gesch\u00e4ftszeichen"
        name="caseReference"
        value={formData.caseReference || ""}
        onChange={onChange}
        placeholder="Falls bekannt"
      />

      <div>
        <Label>Kurze Beschreibung des Vorgangs</Label>
        <textarea
          value={formData.description || ""}
          onChange={(e) => onChange("description", e.target.value)}
          rows={3}
          className="w-full px-3 py-2.5 border border-foreground/15 rounded-xl bg-white/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
          placeholder="Optional: Beschreiben Sie kurz, worum es geht"
        />
      </div>
    </div>
  );
}

function DsgvoForm({ formData, onChange, errors }: Step2Props) {
  const selectedRequests: string[] = formData.dsgvoDataRequests || [];

  function toggleDataRequest(value: string) {
    const current = [...selectedRequests];
    const idx = current.indexOf(value);
    if (idx === -1) {
      current.push(value);
    } else {
      current.splice(idx, 1);
    }
    onChange("dsgvoDataRequests", current);
  }

  return (
    <div className="space-y-4">
      <Select
        label="Art der Auskunft"
        name="dsgvoType"
        value={formData.dsgvoType || ""}
        options={dsgvoTypes}
        onChange={onChange}
        error={errors.dsgvoType}
        required
      />

      <Input
        label="Name des Unternehmens/der Institution"
        name="companyName"
        value={formData.companyName || ""}
        onChange={onChange}
        error={errors.companyName}
        required
        placeholder="z.B. Schufa Holding AG"
      />

      <Input
        label="Kunden-/Vertragsnummer"
        name="customerNumber"
        value={formData.customerNumber || ""}
        onChange={onChange}
        placeholder="Falls bekannt"
      />

      <div>
        <Label required>Welche Daten sollen angefragt werden?</Label>
        <div className="space-y-2">
          {dsgvoDataOptions.map((opt) => (
            <label
              key={opt.value}
              className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition ${
                selectedRequests.includes(opt.value)
                  ? "border-primary bg-primary/5"
                  : "border-foreground/10 hover:border-foreground/20"
              }`}
            >
              <input
                type="checkbox"
                checked={selectedRequests.includes(opt.value)}
                onChange={() => toggleDataRequest(opt.value)}
                className="rounded text-primary focus:ring-primary"
              />
              <span className="text-sm">{opt.label}</span>
            </label>
          ))}
        </div>
        <FieldError error={errors.dsgvoDataRequests} />
      </div>
    </div>
  );
}

export function Step2Details({ formData, onChange, errors }: Step2Props) {
  const titles: Record<string, string> = {
    strafverfahren: "Details zum Strafverfahren",
    behoerdenakte: "Details zur Beh\u00f6rdenakte",
    dsgvo: "Details zur DSGVO-Auskunft",
  };

  return (
    <div>
      <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
        {titles[formData.category || ""] || "Details"}
      </h2>
      <p className="text-foreground/60 mb-6">
        Bitte geben Sie die Details zu Ihrer Akteneinsicht an.
      </p>

      {formData.category === "strafverfahren" && (
        <StrafverfahrenForm formData={formData} onChange={onChange} errors={errors} />
      )}
      {formData.category === "behoerdenakte" && (
        <BehoerdenakteForm formData={formData} onChange={onChange} errors={errors} />
      )}
      {formData.category === "dsgvo" && (
        <DsgvoForm formData={formData} onChange={onChange} errors={errors} />
      )}
    </div>
  );
}
