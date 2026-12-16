import type { SiteConfig } from "../types/content";

function readEnv(key: string): string | undefined {
  if (typeof process !== "undefined" && process.env && process.env[key]) {
    return process.env[key];
  }
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return metaEnv?.[key];
}

export const siteConfig: SiteConfig = {
  name: "Jithin K",
  role: {
    en: "Chief Innovation Officer",
    it: "Chief Innovation Officer",
    ar: "الرئيس التنفيذي للابتكار",
  },
  company: {
    name: "desertwhales.tech",
    url: "https://desertwhales.tech",
    presence: "UAE · KSA · ITA · IND",
    regions: ["UAE", "KSA", "ITA", "IND"],
  },
  location: {
    en: "Palermo & Pagani, Italy",
    it: "Palermo e Pagani, Italia",
    ar: "باليرمو وباغاني، إيطاليا",
  },
  phone: "+39 (Direct on request)",
  eyebrow: {
    en: "AI Innovation · Enterprise Transformation",
    it: "Innovazione IA · Trasformazione aziendale",
    ar: "الابتكار بالذكاء الاصطناعي · التحول المؤسسي",
  },
  heroHeadline: {
    en: "Designing what comes after.",
    it: "Progettare ciò che verrà.",
    ar: "نصمّم ما يأتي بعد ذلك.",
  },
  heroMission: {
    en: "Bringing together AI, clear design, and business strategy to build companies that work smarter.",
    it: "Unire intelligenza artificiale, chiarezza progettuale e strategia per costruire aziende che lavorano meglio.",
    ar: "نجمع بين الذكاء الاصطناعي والتصميم الواضح واستراتيجية الأعمال لبناء مؤسسات تعمل بذكاء وكفاءة أكبر.",
  },
  siteUrl: readEnv("VITE_SITE_URL") || readEnv("SITE_URL") || "https://desertwhales.tech",
  verifiedLinks: {
    linkedin: readEnv("VITE_LINKEDIN_URL") || null,
    email: readEnv("VITE_CONTACT_EMAIL") || "jithinkjacob@live.it",
    github: null,
    phone: "+39 (Direct on request)",
  },
  disclaimer: {
    en: "This executive portfolio features illustrative concepts and strategic frameworks designed to demonstrate AI leadership capabilities. No unverified personal credentials, client engagements, or quantified results are asserted.",
    it: "Questo portfolio direzionale presenta progetti concettuali e quadri strategici concepiti per illustrare competenze di leadership nell'IA. Non vengono affermate credenziali personali, relazioni con clienti o risultati quantificati non verificati.",
    ar: "يعرض هذا الملف القيادي نماذج تصورية وأطر عمل استراتيجية تهدف إلى إبراز قدرات القيادة في مجال الذكاء الاصطناعي. لا يتم ادعاء أي مؤهلات شخصية أو تعاقدات عملاء أو نتائج كمية غير مؤكدة.",
  },
};
