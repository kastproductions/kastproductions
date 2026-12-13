import { type Localized, localized } from "./locale";
import type { PageRecord } from "./records";

/* ---------------------------------------------------------------------------
 * The work
 *
 * Every kind of back-office work we take, named the way a vacancy names it,
 * in the order the spec lists it (`spec.md`, "The work"). The first six get
 * a page of their own in each language; the other five are listed on the
 * home page without one. Each passes the fit test in CONTEXT.md.
 *
 * The one-line summaries of the six are the spec's "What the agent does".
 * The names and summaries of the five without a page follow the `EN` and
 * `LT` maps in `scripts/emails.py` of the lead pipeline, which the spec
 * names as their source (checked on 2026-12-13).
 * ------------------------------------------------------------------------- */
export type Work = {
  /* The role, as a vacancy names it. */
  name: Localized<string>;
  /* What the agent does, in one line that follows the name. */
  summary: Localized<string>;
};

export const work: Work[] = [
  {
    name: localized({ lt: "Buhalterinė apskaita", en: "Bookkeeping" }),
    summary: localized({
      lt: "suveda pirminius dokumentus, registruoja pirkimo ir pardavimo sąskaitas, suderina banko išrašus, parengia mėnesio PVM deklaraciją ir i.SAF rinkmeną",
      en: "enters source documents, posts purchase and sales invoices, reconciles the bank, prepares the monthly VAT return and i.SAF file",
    }),
  },
  {
    name: localized({ lt: "Sąskaitų apdorojimas", en: "Invoice processing" }),
    summary: localized({
      lt: "nuskaito gaunamas sąskaitas, sutikrina jas su užsakymais, užregistruoja ir primena apie vėluojančius mokėjimus",
      en: "reads incoming invoices, matches them to orders, posts them and chases overdue payments",
    }),
  },
  {
    name: localized({ lt: "Darbo užmokestis", en: "Payroll" }),
    summary: localized({
      lt: "apskaičiuoja darbo užmokestį ir atostoginius, tvarko darbo laiko žiniaraščius, parengia „Sodros“ ir VMI deklaracijas",
      en: "calculates pay, timesheets and holiday pay, and prepares the Sodra and VMI filings",
    }),
  },
  {
    name: localized({ lt: "Užsakymų administravimas", en: "Order administration" }),
    summary: localized({
      lt: "suveda užsakymus į jūsų sistemą, patvirtina juos klientams ir tvarko lydimuosius dokumentus",
      en: "enters orders into your system, confirms them to customers and handles the accompanying documents",
    }),
  },
  {
    name: localized({ lt: "Finansinės ataskaitos", en: "Financial reporting" }),
    summary: localized({
      lt: "parengia mėnesio pabaigos ataskaitų rinkinį, nuokrypių analizę ir duomenis konsolidavimui",
      en: "builds the month-end reporting pack, the variance analysis and the consolidation prep",
    }),
  },
  {
    name: localized({ lt: "KYC ir AML patikros", en: "KYC/AML checks" }),
    summary: localized({
      lt: "atlieka pirminę KYC bylų peržiūrą, sankcijų ir PEP patikras, peržiūri įspėjimus dėl operacijų; galutinį sprendimą priima jūsų atitikties pareigūnas",
      en: "reviews KYC files first, screens for sanctions and PEPs, and reviews transaction alerts; the final call stays with your compliance officer",
    }),
  },
  {
    name: localized({ lt: "Skolų administravimas", en: "Credit control and collections" }),
    summary: localized({
      lt: "seka pradelstas sąskaitas, siunčia priminimus, derina mokėjimo grafikus ir rengia ataskaitas",
      en: "tracks overdue invoices, sends reminders, agrees payment plans and reports",
    }),
  },
  {
    name: localized({ lt: "Žalų administravimas", en: "Insurance claims intake" }),
    summary: localized({
      lt: "priima pranešimus apie žalas, patikrina dokumentus pagal draudimo sąlygas ir parengia sprendimo projektą jūsų ekspertui",
      en: "takes in claims, checks the documents against the policy and drafts a decision for your adjuster",
    }),
  },
  {
    name: localized({ lt: "Personalo administravimas", en: "HR administration" }),
    summary: localized({
      lt: "rengia darbo sutartis, įsakymus ir „Sodros“ pranešimus, tvarko darbo laiko žiniaraščius ir atostogų apskaitą",
      en: "drafts employment contracts, orders and Sodra notifications, and keeps the timesheets and leave records",
    }),
  },
  {
    name: localized({ lt: "Viešųjų pirkimų dokumentai", en: "Public procurement documents" }),
    summary: localized({
      lt: "peržiūri pirkimų dokumentus, sutikrina reikalavimus ir parengia pasiūlymus",
      en: "reviews tender documents, checks the requirements and prepares submissions",
    }),
  },
  {
    name: localized({ lt: "Muitinės deklaravimas", en: "Customs declarations" }),
    summary: localized({
      lt: "parengia muitinės deklaracijas pagal sąskaitas, CMR važtaraščius ir pakavimo lapus",
      en: "prepares customs declarations from invoices, CMRs and packing lists",
    }),
  },
];

/* The records of the work pages, one pair per kind of work that has a page.
 * Empty until the six work pages are built; `indexablePages`, the sitemap,
 * the footer and the suite already walk it. */
export const workPages: Localized<PageRecord>[] = [];
