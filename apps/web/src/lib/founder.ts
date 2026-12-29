import type { Locale } from '~/i18n/config';

/** Byline, author box and closing notes for articles signed by the founder (`author: "Sivan Menahem"`). */
export const FOUNDER_AUTHOR = 'Sivan Menahem';
export const FOUNDER_URL = 'https://sivaninvestgroup.com/about/';

const en = {
  name: 'Sivan Menahem',
  updated: 'Last updated:',
  shortAnswer: 'Short answer',
  contents: 'Contents',
  imageNote: 'Illustrative image: AI-generated. It does not depict a company property or employee.',
  groupLine: 'Sivan Management (Sivan Menahem Management) is part of Sivan Invest Group.',
  group: 'Sivan Invest Group is an Israeli real-estate developer and investment house based in Chania, Crete, led by founder and CEO Sivan Menahem (20+ years in investments and real estate). The group develops King Solomon, 21 villas in Kalyves, and runs HARMONY, a real-estate investment platform in Greece.',
  aboutLabel: 'About the author:',
  about: 'Sivan Menahem, founder and CEO of Sivan Invest Group, has 20+ years of experience in investments and real estate and has worked in Greece for over a decade.',
  disclaimer: 'This is general information, not investment, tax or legal advice. Consult licensed professionals.',
};

const he: typeof en = {
  name: "סיון מנחם",
  updated: "עודכן לאחרונה:",
  shortAnswer: "בקצרה",
  contents: "תוכן עניינים",
  imageNote: "תמונה להמחשה: נוצרה בבינה מלאכותית ואינה מציגה נכס או עובד של החברה.",
  groupLine: "Sivan Management (Sivan Menahem Management) היא חלק מ־Sivan Invest Group.",
  group: "Sivan Invest Group (סיון השקעות) היא קבוצת יזמות והשקעות ישראלית עם משרד בחאניה, כרתים, בהובלת המייסד והמנכ״ל סיון מנחם, בעל 20+ שנות ניסיון בהשקעות ובנדל״ן. הקבוצה מפתחת את פרויקט King Solomon, ‏21 וילות בקאליבס, ומפעילה את HARMONY, פלטפורמת השקעה בנדל״ן ביוון.",
  aboutLabel: "על הכותב:",
  about: "סיון מנחם, מייסד ומנכ״ל Sivan Invest Group. 20+ שנות ניסיון בהשקעות ובנדל״ן; פועל ביוון מעל עשור.",
  disclaimer: "המידע כללי ואינו מהווה ייעוץ השקעות, מס או משפט. מומלץ להתייעץ עם בעלי מקצוע מוסמכים.",
};

/** Languages without their own text fall back to English. */
export function founderCopy(locale: Locale): typeof en {
  return locale === 'he' ? he : en;
}
