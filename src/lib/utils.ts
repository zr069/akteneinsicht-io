export function generateOrderNumber(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(10000 + Math.random() * 90000);
  return `AE-${year}-${random}`;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(date));
}

export function formatDateTime(date: string | Date): string {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

export function getSalutationText(salutation: string): string {
  switch (salutation) {
    case "herr": return "Herrn";
    case "frau": return "Frau";
    default: return "";
  }
}

export function getTitleText(title?: string): string {
  switch (title) {
    case "dr": return "Dr.";
    case "prof": return "Prof.";
    case "prof_dr": return "Prof. Dr.";
    default: return "";
  }
}

export function getAuthorityTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    fahrerlaubnisbehoerde: "Fahrerlaubnisbehörde / Führerscheinstelle",
    bauamt: "Bauamt / Baubehörde",
    gluecksspielbehoerde: "Glücksspielbehörde",
    auslaenderbehoerde: "Ausländerbehörde",
    jugendamt: "Jugendamt",
    finanzamt: "Finanzamt",
    jobcenter: "Jobcenter / Agentur für Arbeit",
    sozialamt: "Sozialamt",
    gesundheitsamt: "Gesundheitsamt",
    gewerbeamt: "Gewerbeamt",
    ordnungsamt: "Ordnungsamt",
    polizei: "Polizei",
    standesamt: "Standesamt",
    schulamt: "Schulamt",
    umweltamt: "Umweltamt",
    sonstige: "Sonstige Behörde",
  };
  return labels[type] || type;
}

export function getCategoryLabel(category: string): string {
  switch (category) {
    case "strafverfahren": return "Strafverfahren";
    case "behoerdenakte": return "Behördenakte";
    case "dsgvo": return "DSGVO-Auskunft";
    default: return category;
  }
}

export function getSubcategoryLabel(subcategory: string): string {
  switch (subcategory) {
    case "ermittlungsverfahren": return "Ermittlungsverfahren (Staatsanwaltschaft)";
    case "bussgeldverfahren": return "Bußgeldverfahren (Ordnungswidrigkeit)";
    case "gerichtsakte": return "Gerichtsakte (abgeschlossenes Verfahren)";
    default: return subcategory;
  }
}

export function getRoleLabel(role: string): string {
  switch (role) {
    case "beschuldigter": return "Beschuldigter";
    case "zeuge": return "Zeuge";
    case "geschaedigter": return "Geschädigter";
    case "nebenklaeger": return "Nebenkläger";
    case "sonstiges": return "Sonstiges";
    default: return role;
  }
}
