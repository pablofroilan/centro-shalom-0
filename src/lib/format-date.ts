export function formatDate(date: string, locale: string) {
  const parsed = new Date(date);

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}