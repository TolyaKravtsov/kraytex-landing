import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "es", "de", "uk", "ru", "pl"],
  defaultLocale: "en",
});
