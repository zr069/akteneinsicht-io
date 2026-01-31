import { z } from "zod";

export const step1Schema = z.object({
  category: z.enum(["strafverfahren", "behoerdenakte", "dsgvo"], {
    message: "Bitte wählen Sie eine Kategorie aus.",
  }),
});

export const step2StrafverfahrenSchema = z.object({
  subcategory: z.enum(["ermittlungsverfahren", "bussgeldverfahren", "gerichtsakte"], {
    message: "Bitte wählen Sie die Art des Verfahrens.",
  }),
  bundesland: z.string().min(1, "Bitte wählen Sie ein Bundesland."),
  authorityCity: z.string().min(1, "Bitte geben Sie die Stadt an."),
  authorityName: z.string().min(1, "Bitte geben Sie die zuständige Behörde an."),
  caseReference: z.string().optional(),
  caseReferenceUnknown: z.boolean().optional(),
  roleInCase: z.enum(["beschuldigter", "zeuge", "geschaedigter", "nebenklaeger", "sonstiges"], {
    message: "Bitte wählen Sie Ihre Rolle im Verfahren.",
  }),
});

export const step2BehoerdenakteSchema = z.object({
  authorityType: z.string().min(1, "Bitte wählen Sie den Behördentyp."),
  authorityTypeOther: z.string().optional(),
  bundesland: z.string().min(1, "Bitte wählen Sie ein Bundesland."),
  authorityCity: z.string().min(1, "Bitte geben Sie die Stadt/Gemeinde an."),
  caseReference: z.string().optional(),
  description: z.string().optional(),
});

export const step2DsgvoSchema = z.object({
  dsgvoType: z.enum(["schufa", "versicherung", "bank", "arbeitgeber", "online_dienst", "sonstiges"], {
    message: "Bitte wählen Sie die Art der Auskunft.",
  }),
  companyName: z.string().min(1, "Bitte geben Sie den Namen des Unternehmens an."),
  customerNumber: z.string().optional(),
  dsgvoDataRequests: z.array(z.string()).min(1, "Bitte wählen Sie mindestens eine Option."),
});

export const step3Schema = z.object({
  salutation: z.enum(["herr", "frau", "divers", "keine_angabe"], {
    message: "Bitte wählen Sie eine Anrede.",
  }),
  title: z.string().optional(),
  firstName: z.string().min(1, "Bitte geben Sie Ihren Vornamen ein."),
  lastName: z.string().min(1, "Bitte geben Sie Ihren Nachnamen ein."),
  birthDate: z.string().min(1, "Bitte geben Sie Ihr Geburtsdatum ein."),
  birthPlace: z.string().min(1, "Bitte geben Sie Ihren Geburtsort ein."),
  street: z.string().min(1, "Bitte geben Sie Ihre Straße und Hausnummer ein."),
  postalCode: z
    .string()
    .min(1, "Bitte geben Sie Ihre PLZ ein.")
    .regex(/^\d{5}$/, "Die PLZ muss 5-stellig sein."),
  city: z.string().min(1, "Bitte geben Sie Ihren Ort ein."),
  email: z
    .string()
    .min(1, "Bitte geben Sie Ihre E-Mail-Adresse ein.")
    .email("Bitte geben Sie eine gültige E-Mail-Adresse ein."),
  phone: z.string().min(1, "Bitte geben Sie Ihre Telefonnummer ein."),
  nationality: z.string().optional(),
});

export const step4Schema = z.object({
  privacyAccepted: z.literal(true, {
    error: "Bitte akzeptieren Sie die Datenschutzhinweise.",
  }),
  mandatsvereinbarungAccepted: z.literal(true, {
    error: "Bitte akzeptieren Sie die Mandatsvereinbarung.",
  }),
  mandateAccepted: z.literal(true, {
    error: "Bitte erteilen Sie das Mandat.",
  }),
  powerOfAttorneyAccepted: z.literal(true, {
    error: "Bitte erteilen Sie die Vollmacht.",
  }),
  withdrawalWaiverAccepted: z.literal(true, {
    error: "Bitte stimmen Sie dem Verzicht auf das Widerrufsrecht zu.",
  }),
});
