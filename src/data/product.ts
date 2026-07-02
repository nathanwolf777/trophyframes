export type FrameType = "solo" | "duo";

export interface FrameConfig {
  type: FrameType;
  time: string;
  firstName: string;
  lastName: string;
  partner1: string;
  partner2: string;
  country: string;
  countryCode: string;
  city: string;
  year: string;
  category: string;
  ranking: string;
  centralImage: string | null;
}

export const PRICE_EUR = 29.99;

export const defaultConfig: FrameConfig = {
  type: "solo",
  time: "00:42:18",
  firstName: "Alex",
  lastName: "Martin",
  partner1: "Alex Martin",
  partner2: "Sam Dubois",
  country: "France",
  countryCode: "FR",
  city: "Paris",
  year: "2025",
  category: "Elite",
  ranking: "1",
  centralImage: null,
};

export const countries: { name: string; code: string }[] = [
  { name: "France", code: "FR" },
  { name: "Belgique", code: "BE" },
  { name: "Suisse", code: "CH" },
  { name: "Canada", code: "CA" },
  { name: "États-Unis", code: "US" },
  { name: "Royaume-Uni", code: "GB" },
  { name: "Allemagne", code: "DE" },
  { name: "Espagne", code: "ES" },
  { name: "Italie", code: "IT" },
  { name: "Portugal", code: "PT" },
  { name: "Pays-Bas", code: "NL" },
  { name: "Suède", code: "SE" },
  { name: "Norvège", code: "NO" },
  { name: "Danemark", code: "DK" },
  { name: "Australie", code: "AU" },
  { name: "Brésil", code: "BR" },
  { name: "Japon", code: "JP" },
];

export function flagEmoji(code: string): string {
  if (!code || code.length !== 2) return "🏳️";
  return code
    .toUpperCase()
    .replace(/./g, (c) =>
      String.fromCodePoint(127397 + c.charCodeAt(0))
    );
}
