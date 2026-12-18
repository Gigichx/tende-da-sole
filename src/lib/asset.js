// Prefissa i file di public/ con la base di Vite ("/" in locale, "/tende-da-sole/" su Pages).
export function asset(path) {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${String(path).replace(/^\//, "")}`;
}
