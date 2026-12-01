export const CONTACT_EMAIL = "kontakt@marcinzogrodnik.pl";
export const CONTACT_PHONE = "739 907 919";
export const CONTACT_PHONE_HREF = "tel:+48739907919";

export const BASE_CITY = "Katowice";
export const SERVED_CITIES = [
  "Katowice",
  "Gliwice",
  "Zabrze",
  "Tychy",
  "Sosnowiec",
  "Chorzów",
  "Bytom",
  "Ruda Śląska",
  "Dąbrowa Górnicza",
  "Mikołów",
];

// areaServed do danych strukturalnych: miasta Śląska, województwo i cała Polska.
export const AREA_SERVED = [
  ...SERVED_CITIES.map((name) => ({ "@type": "City", name })),
  { "@type": "AdministrativeArea", name: "województwo śląskie" },
  { "@type": "Country", name: "Polska" },
];
