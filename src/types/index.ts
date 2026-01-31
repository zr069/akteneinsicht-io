export type Category = "strafverfahren" | "behoerdenakte" | "dsgvo";

export type StrafverfahrenSubcategory =
  | "ermittlungsverfahren"
  | "bussgeldverfahren"
  | "gerichtsakte";

export type RoleInCase =
  | "beschuldigter"
  | "zeuge"
  | "geschaedigter"
  | "nebenklaeger"
  | "sonstiges";

export type Salutation = "herr" | "frau" | "divers" | "keine_angabe";
export type Title = "" | "dr" | "prof" | "prof_dr";

export type AuthorityType =
  | "fahrerlaubnisbehoerde"
  | "bauamt"
  | "gluecksspielbehoerde"
  | "auslaenderbehoerde"
  | "jugendamt"
  | "finanzamt"
  | "jobcenter"
  | "sozialamt"
  | "gesundheitsamt"
  | "gewerbeamt"
  | "ordnungsamt"
  | "polizei"
  | "standesamt"
  | "schulamt"
  | "umweltamt"
  | "sonstige";

export type DsgvoType =
  | "schufa"
  | "versicherung"
  | "bank"
  | "arbeitgeber"
  | "online_dienst"
  | "sonstiges";

export type DsgvoDataRequest =
  | "alle_daten"
  | "herkunft"
  | "empfaenger"
  | "zweck"
  | "loeschung";

export type OrderStatus =
  | "pending"
  | "paid"
  | "processing"
  | "completed"
  | "cancelled";

export interface FormData {
  // Step 1
  category: Category;

  // Step 2 - Strafverfahren
  subcategory?: StrafverfahrenSubcategory;
  bundesland?: string;
  authorityCity?: string;
  authorityName?: string;
  caseReference?: string;
  caseReferenceUnknown?: boolean;
  roleInCase?: RoleInCase;

  // Step 2 - Behördenakte
  authorityType?: AuthorityType;
  authorityTypeOther?: string;
  description?: string;

  // Step 2 - DSGVO
  dsgvoType?: DsgvoType;
  companyName?: string;
  customerNumber?: string;
  dsgvoDataRequests?: DsgvoDataRequest[];

  // Step 3
  salutation: Salutation;
  title?: Title;
  firstName: string;
  lastName: string;
  birthDate: string;
  birthPlace: string;
  street: string;
  postalCode: string;
  city: string;
  email: string;
  phone: string;
  nationality?: string;

  // Step 4
  privacyAccepted: boolean;
  mandateAccepted: boolean;
  powerOfAttorneyAccepted: boolean;
  withdrawalWaiverAccepted: boolean;
  mandatsvereinbarungAccepted: boolean;
}

export interface Order extends FormData {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  stripeSessionId?: string;
  stripePaymentIntent?: string;
  amountPaid?: number;
  paidAt?: string;
  documentGenerated: boolean;
  documentSentAt?: string;
}

export const BUNDESLAENDER = [
  "Baden-Württemberg",
  "Bayern",
  "Berlin",
  "Brandenburg",
  "Bremen",
  "Hamburg",
  "Hessen",
  "Mecklenburg-Vorpommern",
  "Niedersachsen",
  "Nordrhein-Westfalen",
  "Rheinland-Pfalz",
  "Saarland",
  "Sachsen",
  "Sachsen-Anhalt",
  "Schleswig-Holstein",
  "Thüringen",
] as const;
