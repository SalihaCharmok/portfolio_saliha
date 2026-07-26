/**
 * Impressum & Datenschutz – bitte vollständig ausfüllen (Schweiz).
 * UID: nur wenn du im UID-Register eingetragen bist (MwSt.).
 */
export const SITE_LEGAL = {
  /** Name wie im Alltag / auf Rechnungen */
  ownerName: "Saliha Charmok",
  /** Rechtsform: z. B. Einzelunternehmung, Einzelfirma, GmbH … */
  legalForm: "Einzelunternehmung",
  /** Strasse und Hausnummer */
  street: "[Strasse Nr.]",
  plz: "[PLZ]",
  city: "[Ort]",
  /** z. B. ZH, BE, GE */
  canton: "[Kanton]",
  country: "Schweiz",
  email: "charmok.saliha@hotmail.com",
  /** Optional – leer lassen, wenn nicht angegeben werden soll */
  phone: "" as string,
  /** z. B. CHE-123.456.789 MWST – nur wenn vorhanden */
  vatUid: "",
  /** z. B. CH-020.4.123.456-7 – nur wenn im Handelsregister eingetragen */
  commercialRegister: "",
  /** Domain der Website (ohne https) */
  siteDomain: "www.deine-domain.ch",
} as const

export function fullAddress(): string {
  const { street, plz, city, canton, country } = SITE_LEGAL
  return `${street}, ${plz} ${city}, ${canton}, ${country}`
}
