"use client";

import type { FormData } from "@/types";

interface Step3Props {
  formData: Partial<FormData>;
  onChange: (field: string, value: string) => void;
  errors: Record<string, string>;
}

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

const inputBase =
  "w-full px-3 py-2.5 border rounded-xl bg-white/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition";

export function Step3Personal({ formData, onChange, errors }: Step3Props) {
  return (
    <div>
      <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
        Pers&ouml;nliche Daten
      </h2>
      <p className="text-foreground/60 mb-6">
        Bitte geben Sie Ihre pers&ouml;nlichen Daten ein. Diese werden f&uuml;r
        den Schriftsatz und die Vollmacht ben&ouml;tigt.
      </p>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label required>Anrede</Label>
            <select
              value={formData.salutation || ""}
              onChange={(e) => onChange("salutation", e.target.value)}
              className={`${inputBase} ${
                errors.salutation ? "border-red-500" : "border-foreground/15"
              }`}
            >
              <option value="">Bitte w&auml;hlen...</option>
              <option value="herr">Herr</option>
              <option value="frau">Frau</option>
              <option value="divers">Divers</option>
              <option value="keine_angabe">Keine Angabe</option>
            </select>
            <FieldError error={errors.salutation} />
          </div>
          <div>
            <Label>Titel</Label>
            <select
              value={formData.title || ""}
              onChange={(e) => onChange("title", e.target.value)}
              className={`${inputBase} border-foreground/15`}
            >
              <option value="">Kein Titel</option>
              <option value="dr">Dr.</option>
              <option value="prof">Prof.</option>
              <option value="prof_dr">Prof. Dr.</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label required>Vorname</Label>
            <input
              type="text"
              value={formData.firstName || ""}
              onChange={(e) => onChange("firstName", e.target.value)}
              className={`${inputBase} ${
                errors.firstName ? "border-red-500" : "border-foreground/15"
              }`}
            />
            <FieldError error={errors.firstName} />
          </div>
          <div>
            <Label required>Nachname</Label>
            <input
              type="text"
              value={formData.lastName || ""}
              onChange={(e) => onChange("lastName", e.target.value)}
              className={`${inputBase} ${
                errors.lastName ? "border-red-500" : "border-foreground/15"
              }`}
            />
            <FieldError error={errors.lastName} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label required>Geburtsdatum</Label>
            <input
              type="date"
              value={formData.birthDate || ""}
              onChange={(e) => onChange("birthDate", e.target.value)}
              className={`${inputBase} ${
                errors.birthDate ? "border-red-500" : "border-foreground/15"
              }`}
            />
            <FieldError error={errors.birthDate} />
          </div>
          <div>
            <Label required>Geburtsort</Label>
            <input
              type="text"
              value={formData.birthPlace || ""}
              onChange={(e) => onChange("birthPlace", e.target.value)}
              className={`${inputBase} ${
                errors.birthPlace ? "border-red-500" : "border-foreground/15"
              }`}
            />
            <FieldError error={errors.birthPlace} />
          </div>
        </div>

        <div>
          <Label required>Stra&szlig;e und Hausnummer</Label>
          <input
            type="text"
            value={formData.street || ""}
            onChange={(e) => onChange("street", e.target.value)}
            className={`${inputBase} ${
              errors.street ? "border-red-500" : "border-foreground/15"
            }`}
          />
          <FieldError error={errors.street} />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <Label required>PLZ</Label>
            <input
              type="text"
              value={formData.postalCode || ""}
              onChange={(e) => onChange("postalCode", e.target.value)}
              maxLength={5}
              className={`${inputBase} ${
                errors.postalCode ? "border-red-500" : "border-foreground/15"
              }`}
            />
            <FieldError error={errors.postalCode} />
          </div>
          <div className="col-span-2">
            <Label required>Ort</Label>
            <input
              type="text"
              value={formData.city || ""}
              onChange={(e) => onChange("city", e.target.value)}
              className={`${inputBase} ${
                errors.city ? "border-red-500" : "border-foreground/15"
              }`}
            />
            <FieldError error={errors.city} />
          </div>
        </div>

        <div>
          <Label required>E-Mail-Adresse</Label>
          <input
            type="email"
            value={formData.email || ""}
            onChange={(e) => onChange("email", e.target.value)}
            className={`${inputBase} ${
              errors.email ? "border-red-500" : "border-foreground/15"
            }`}
          />
          <FieldError error={errors.email} />
        </div>

        <div>
          <Label required>Telefon</Label>
          <input
            type="tel"
            value={formData.phone || ""}
            onChange={(e) => onChange("phone", e.target.value)}
            className={`${inputBase} ${
              errors.phone ? "border-red-500" : "border-foreground/15"
            }`}
          />
          <FieldError error={errors.phone} />
        </div>

        <div>
          <Label>Staatsangeh&ouml;rigkeit</Label>
          <input
            type="text"
            value={formData.nationality || ""}
            onChange={(e) => onChange("nationality", e.target.value)}
            placeholder="Optional"
            className={`${inputBase} border-foreground/15`}
          />
        </div>
      </div>
    </div>
  );
}
