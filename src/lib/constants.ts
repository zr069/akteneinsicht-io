export const KANZLEI = {
  name: "DR. SARAFI Rechtsanwaltsgesellschaft mbH",
  street: "Leerbachstraße 54",
  postalCode: "60322",
  city: "Frankfurt am Main",
  phone: "069 / 70793-660",
  fax: "069 / 70793-727",
  email: "info@sarafi.de",
  geschaeftsfuehrer: "Rechtsanwalt Dr. Nik Sarafi",
  handelsregister: "Amtsgericht Frankfurt am Main, HRB 131781",
  ustIdNr: "DE326113355",
  versicherung: "Allianz Versicherungs-AG",
  versicherungsSumme: "2.500.000 €",
} as const;

export const PRICES = {
  verfahrensgebuehr: 60.0,
  auslagenpauschale: 20.0,
  mwst: 15.2,
  rechtsanwaltskosten: 95.2,
  aktenversendungspauschale: 12.0,
  gesamt: 107.2,
  gesamtCents: 10720,
  kopierKostenProSeite: 0.1,
  kopierKostenFrei: 50,
} as const;

export const STRIPE_AMOUNT = PRICES.gesamtCents;
