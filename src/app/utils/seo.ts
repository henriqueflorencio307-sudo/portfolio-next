export const siteUrl = "https://hennridev.work";
export const locales = ["pt", "en", "es"];

export const languageAlternates = {
  ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}`])),
  "x-default": `${siteUrl}/pt`,
};
