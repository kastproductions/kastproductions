import { type Localized, localized } from "./locale";

/* ---------------------------------------------------------------------------
 * The work pages' documents
 *
 * Each function page shows the work itself as a paper in its first screen
 * (ADR-0013, ADR-0012): an order email turned into a confirmation, a
 * morning's customer inbox, a tender requirements list, an invoice and the
 * entry it became, a new employee's paperwork, a KYC file note. Every one is
 * made up, and the page labels it as an example (`Artefact` in
 * `src/components/document.tsx`).
 *
 * The rules every document keeps:
 *
 * - Nothing in it is real but the checker, which is the company
 *   (`checker`, "KastProductions"). The companies are UAB „Pavyzdys“,
 *   UAB „Jūsų įmonė“ and UAB „Naujas klientas“, the people Vardenis
 *   Pavardenis and Vardenė Pavardenė, the Lithuanian placeholder names.
 * - A company code or VAT code is one repeated digit (111111111,
 *   LT222222222222), so it can never match an entry in the register;
 *   `tests/examples.test.ts` holds that.
 * - A currency is named in a column or a row heading, never beside a figure,
 *   because no page prints a euro amount (`tests/languages.test.ts`).
 * - Its sums add up, its rates are the ones a Lithuanian document of 2026
 *   prints (PVM 21 %), and one line in each waits for the client's
 *   decision: the hand-back's open question, which the checker never
 *   answers alone.
 *
 * The English page shows the same Lithuanian paper: its parties, codes and
 * figures as a Lithuanian document prints them, its labels in English.
 * ------------------------------------------------------------------------- */

/* A line the checker matched (`checked`), or one that waits for the
 * client's decision (`open`). A line with no mark is context. */
export type DocumentMark = "checked" | "open";

export type DocumentTable = {
  /* A heading inside the paper, over this table: "Apskaitos įrašas". */
  title?: string;
  /* The column headings. The first column names the line; the rest hold
   * figures (`figures`, set right in tabular numerals) or words. */
  columns: string[];
  figures: boolean;
  rows: { cells: string[]; mark?: DocumentMark }[];
  /* Rows under a rule: a subtotal, a total. The last one is set strong. */
  foot?: string[][];
};

export type WorkDocument = {
  /* What the paper is, beside the example label. */
  caption: string;
  title: string;
  /* The number and the date on the title line. */
  meta: string;
  /* The parties, the employee, the client: a label and up to three lines. */
  parties: { label: string; lines: string[] }[];
  tables: DocumentTable[];
  /* Facts the paper states after its tables, a label and a value each. */
  remarks?: { label: string; value: string }[];
  /* The question the hand-back leaves for the client. */
  open: string;
  /* The day the checker signed it off. */
  checkedOn: string;
};

/* The words every document prints around its own. */
export const documentWords = localized({
  lt: {
    open: "Laukia jūsų sprendimo",
    checkedBy: "Patikrino",
    marks: "Patikrinimo žyma",
  },
  en: {
    open: "Waiting for your decision",
    checkedBy: "Checked by",
    marks: "Checker’s mark",
  },
});

const nbsp = " ";
/* A sum as a Lithuanian document prints it: a no-break space between
 * thousands, a decimal comma. */
const sum = (value: string) => value.replace(/^(\d{1,3})(\d{3}),/, `$1${nbsp}$2,`);

const seller = {
  name: "UAB „Pavyzdys“",
  code: "111111111",
  vat: "LT111111111111",
  address: "Pavyzdžių g. 1, Vilnius",
};
const client = {
  name: "UAB „Jūsų įmonė“",
  code: "222222222",
  vat: "LT222222222222",
  address: "Pavyzdžių g. 7, Vilnius",
};

/* Bookkeeping: a purchase invoice and the entry it became, one line of it
 * waiting for the client's call on how to treat a software licence. */
export const bookkeepingDocument: Localized<WorkDocument> = localized<WorkDocument>({
  lt: {
    caption: "Gauta sąskaita ir jos apskaitos įrašas",
    title: "PVM sąskaita faktūra",
    meta: "Serija PVZ Nr. 00977, 2026-11-14",
    parties: [
      { label: "Pardavėjas", lines: [seller.name, `Įm. k. ${seller.code}`, `PVM k. ${seller.vat}`] },
      { label: "Pirkėjas", lines: [client.name, `Įm. k. ${client.code}`, `PVM k. ${client.vat}`] },
    ],
    tables: [
      {
        columns: ["Pavadinimas", "Kiekis", "Suma, Eur"],
        figures: true,
        rows: [{ cells: ["Projektų valdymo programos licencija, 12 mėn.", "1 vnt.", sum("1200,00")], mark: "checked" }],
        foot: [
          ["Suma be PVM", "", sum("1200,00")],
          ["PVM 21 %", "", "252,00"],
          ["Iš viso su PVM", "", sum("1452,00")],
        ],
      },
      {
        title: "Apskaitos įrašas",
        columns: ["Sąskaita", "Debetas", "Kreditas"],
        figures: true,
        rows: [
          { cells: ["Sąnaudos ar nematerialusis turtas?", sum("1200,00"), ""], mark: "open" },
          { cells: ["2441 Gautinas PVM", "252,00", ""], mark: "checked" },
          { cells: ["4430 Skolos tiekėjams", "", sum("1452,00")], mark: "checked" },
        ],
      },
    ],
    open: "Metinę programos licenciją pripažinti sąnaudomis ar apskaityti kaip nematerialųjį turtą?",
    checkedOn: "2026-12-02",
  },
  en: {
    caption: "An incoming invoice and its ledger entry",
    title: "VAT invoice",
    meta: "Series PVZ No. 00977, 2026-11-14",
    parties: [
      { label: "Seller", lines: [seller.name, `Co. code ${seller.code}`, `VAT code ${seller.vat}`] },
      { label: "Buyer", lines: [client.name, `Co. code ${client.code}`, `VAT code ${client.vat}`] },
    ],
    tables: [
      {
        columns: ["Goods or service", "Qty", "Amount, EUR"],
        figures: true,
        rows: [{ cells: ["Project management software licence, 12 months", "1 pc", sum("1200,00")], mark: "checked" }],
        foot: [
          ["Net", "", sum("1200,00")],
          ["VAT 21 %", "", "252,00"],
          ["Total", "", sum("1452,00")],
        ],
      },
      {
        title: "Ledger entry",
        columns: ["Account", "Debit", "Credit"],
        figures: true,
        rows: [
          { cells: ["An expense or an intangible asset?", sum("1200,00"), ""], mark: "open" },
          { cells: ["2441 VAT receivable", "252,00", ""], mark: "checked" },
          { cells: ["4430 Trade payables", "", sum("1452,00")], mark: "checked" },
        ],
      },
    ],
    open: "Post the annual software licence as an expense, or as an intangible asset?",
    checkedOn: "2026-12-02",
  },
});

/* Orders and logistics: a customer's emailed order, entered as lines in the
 * client's ERP under its item codes and drafted as a confirmation, one line
 * short in stock. */
export const orderConfirmationDocument: Localized<WorkDocument> = localized<WorkDocument>({
  lt: {
    caption: "Užsakymas iš el. laiško, suvestas į sistemą",
    title: "Užsakymo patvirtinimas",
    meta: "Nr. UŽS-0533, 2026-11-20",
    parties: [
      { label: "Pirkėjas", lines: [seller.name, `Įm. k. ${seller.code}`, seller.address] },
      { label: "Gauta", lines: ["El. laiškas su PDF užsakymu", "2026-11-20 08:14", "Pirkėjo užsakymas Nr. P-1187"] },
    ],
    tables: [
      {
        title: "Eilutės ERP sistemoje",
        columns: ["Prekė", "Kiekis", "Kaina, Eur", "Suma, Eur"],
        figures: true,
        rows: [
          { cells: ["LEN-180 Metalinė lentyna, 180 cm", "12 vnt.", "45,00", "540,00"], mark: "checked" },
          { cells: ["LEN-KMP Tvirtinimo komplektas", "12 vnt.", "6,50", "78,00"], mark: "checked" },
          { cells: ["STL-160 Darbo stalas 160×80 cm", "4 vnt.", "189,00", "756,00"], mark: "open" },
        ],
        foot: [
          ["Suma be PVM", "", "", sum("1374,00")],
          ["PVM 21 %", "", "", "288,54"],
          ["Iš viso su PVM", "", "", sum("1662,54")],
        ],
      },
    ],
    remarks: [
      { label: "Kainos", value: "Pagal 2026 m. kainoraštį" },
      { label: "Pristatymo data", value: "2026-11-27" },
    ],
    open: "Sandėlyje yra tik 2 darbo stalai iš 4 užsakytų. Pristatyti dalį dabar ar nukelti pristatymo datą?",
    checkedOn: "2026-11-20",
  },
  en: {
    caption: "An emailed order, entered in the system",
    title: "Order confirmation",
    meta: "No. UŽS-0533, 2026-11-20",
    parties: [
      { label: "Buyer", lines: [seller.name, `Co. code ${seller.code}`, seller.address] },
      { label: "Received", lines: ["Email with a PDF order", "2026-11-20, 08:14", "Buyer’s order No. P-1187"] },
    ],
    tables: [
      {
        title: "Lines in the ERP",
        columns: ["Item", "Qty", "Price, EUR", "Amount, EUR"],
        figures: true,
        rows: [
          { cells: ["LEN-180 Metal shelving unit, 180 cm", "12 pcs", "45,00", "540,00"], mark: "checked" },
          { cells: ["LEN-KMP Fixing kit", "12 pcs", "6,50", "78,00"], mark: "checked" },
          { cells: ["STL-160 Work table 160×80 cm", "4 pcs", "189,00", "756,00"], mark: "open" },
        ],
        foot: [
          ["Net", "", "", sum("1374,00")],
          ["VAT 21 %", "", "", "288,54"],
          ["Total", "", "", sum("1662,54")],
        ],
      },
    ],
    remarks: [
      { label: "Prices", value: "From the 2026 price list" },
      { label: "Delivery date", value: "2026-11-27" },
    ],
    open: "Only 2 of the 4 work tables are in stock. Deliver part now, or move the date?",
    checkedOn: "2026-11-20",
  },
});

/* Customer requests: a morning's shared inbox, each email filed and a reply
 * drafted, and one complaint held for the client because the refund it asks
 * for is above their limit. */
export const customerQueueDocument: Localized<WorkDocument> = localized<WorkDocument>({
  lt: {
    caption: "Rytinės užklausos su parengtais atsakymais",
    title: "Užklausų eilė",
    meta: "2026-12-11 08:00–12:00",
    parties: [
      { label: "Pašto dėžutė", lines: [client.name, "Bendra klientų aptarnavimo dėžutė"] },
      { label: "Per rytą", lines: ["5 nauji laiškai", "4 atsakymai parengti, 1 laiškas perduotas jums"] },
    ],
    tables: [
      {
        columns: ["Laiškas", "Kategorija", "Parengta"],
        figures: false,
        rows: [
          { cells: ["„Kur mano siunta?“", "Užsakymo būsena", "Atsakymas su siuntos būsena"], mark: "checked" },
          { cells: ["„Netiko dydis, noriu grąžinti“", "Grąžinimas", "Grąžinimo instrukcija, terminas nepasibaigęs"], mark: "checked" },
          { cells: ["„Sąskaitoje klaidingas adresas“", "Sąskaita", "Pataisyta sąskaita ir atsakymas"], mark: "checked" },
          { cells: ["„Kada vėl turėsite šį modelį?“", "Klausimas apie prekę", "Atsakymas pagal sandėlio likučius"], mark: "checked" },
          { cells: ["„Jau trečią kartą gaunu sugadintą prekę“", "Skundas", "Perduota jums"], mark: "open" },
        ],
      },
    ],
    remarks: [
      { label: "Atsakymų tonas", value: "Pagal jūsų stiliaus vadovą" },
      { label: "CRM", value: "Visi penki laiškai įrašyti" },
    ],
    open: "Klientas prašo kompensacijos, didesnės už jūsų nustatytą ribą. Skirti kompensaciją ar pasiūlyti pakeisti prekę?",
    checkedOn: "2026-12-11",
  },
  en: {
    caption: "A morning’s requests, with replies drafted",
    title: "Request queue",
    meta: "2026-12-11, 08:00–12:00",
    parties: [
      { label: "Inbox", lines: [client.name, "Shared customer service inbox"] },
      { label: "This morning", lines: ["5 new emails", "4 replies drafted, 1 passed to you"] },
    ],
    tables: [
      {
        columns: ["Email", "Category", "Drafted"],
        figures: false,
        rows: [
          { cells: ["“Where is my parcel?”", "Order status", "Reply with the tracking status"], mark: "checked" },
          { cells: ["“Wrong size, I want to return it”", "Return", "Return instructions, within the deadline"], mark: "checked" },
          { cells: ["“The address on my invoice is wrong”", "Billing", "Corrected invoice and a reply"], mark: "checked" },
          { cells: ["“When will this model be back?”", "Product question", "Reply from the stock levels"], mark: "checked" },
          { cells: ["“The third damaged item in a row”", "Complaint", "Passed to you"], mark: "open" },
        ],
      },
    ],
    remarks: [
      { label: "Tone", value: "Your style guide" },
      { label: "CRM", value: "All five emails recorded" },
    ],
    open: "The customer asks for a refund above your limit. Grant it, or offer a replacement?",
    checkedOn: "2026-12-11",
  },
});

/* Sales administration: a tender's requirements, each against the document
 * that proves it, and one certificate that has lapsed. */
export const tenderChecklistDocument: Localized<WorkDocument> = localized<WorkDocument>({
  lt: {
    caption: "Pirkimo reikalavimai ir juos įrodantys dokumentai",
    title: "Pirkimo reikalavimų sąrašas",
    meta: "Pirkimas Nr. 1111, 2026-12-08",
    parties: [
      { label: "Pirkėjas", lines: [seller.name, `Įm. k. ${seller.code}`] },
      { label: "Pirkimo objektas", lines: ["Sandėlio lentynų tiekimas ir montavimas", "Pasiūlymus pateikti iki 2026-12-18"] },
    ],
    tables: [
      {
        columns: ["Reikalavimas", "Įrodantis dokumentas"],
        figures: false,
        rows: [
          { cells: ["Nėra mokestinių nepriemokų", "VMI pažyma, 2026-12-04"], mark: "checked" },
          { cells: ["Nėra įsiskolinimų „Sodrai“", "„Sodros“ pažyma, 2026-12-04"], mark: "checked" },
          { cells: ["Dvi panašios sutartys per pastaruosius trejus metus", "Dvi sutartys su pirkėjų atsiliepimais"], mark: "checked" },
          { cells: ["Garantija ne trumpesnė kaip 24 mėn.", "Pasiūlyme nurodyta 36 mėn."], mark: "checked" },
          { cells: ["Montuotojas turi darbų aukštyje pažymėjimą", "Pažymėjimas galiojo iki 2026-10-31"], mark: "open" },
        ],
      },
    ],
    remarks: [
      { label: "Kaina", value: "Pagal 2026 m. kainoraštį" },
      { label: "Pasiūlymo forma", value: "Užpildyta" },
    ],
    open: "Montuotojo darbų aukštyje pažymėjimas nebegalioja. Nurodyti kitą montuotoją ar laukti naujo pažymėjimo?",
    checkedOn: "2026-12-09",
  },
  en: {
    caption: "A tender’s requirements and the documents that prove them",
    title: "Tender requirements list",
    meta: "Tender No. 1111, 2026-12-08",
    parties: [
      { label: "Buyer", lines: [seller.name, `Co. code ${seller.code}`] },
      { label: "Subject", lines: ["Supply and fitting of warehouse shelving", "Bids due 2026-12-18"] },
    ],
    tables: [
      {
        columns: ["Requirement", "Proved by"],
        figures: false,
        rows: [
          { cells: ["No tax arrears", "VMI certificate, 2026-12-04"], mark: "checked" },
          { cells: ["No Sodra arrears", "Sodra certificate, 2026-12-04"], mark: "checked" },
          { cells: ["Two similar contracts in three years", "Two contracts with buyers’ references"], mark: "checked" },
          { cells: ["A warranty of at least 24 months", "The bid offers 36 months"], mark: "checked" },
          { cells: ["The fitter holds a work-at-height certificate", "Certificate valid until 2026-10-31"], mark: "open" },
        ],
      },
    ],
    remarks: [
      { label: "Price", value: "From the 2026 price list" },
      { label: "Bid form", value: "Filled in" },
    ],
    open: "The fitter’s work-at-height certificate has lapsed. Name another fitter, or wait for the renewal?",
    checkedOn: "2026-12-09",
  },
});

/* HR administration: a new employee's paperwork before the first day, one
 * item waiting for the client to say who gives the safety briefing. */
export const onboardingDocument: Localized<WorkDocument> = localized<WorkDocument>({
  lt: {
    caption: "Naujo darbuotojo priėmimo dokumentai",
    title: "Priėmimo į darbą dokumentai",
    meta: "2026-12-11",
    parties: [
      { label: "Darbuotojas", lines: ["Vardenis Pavardenis", "Sandėlio operatorius", "Pradeda dirbti 2026-12-15"] },
      { label: "Darbdavys", lines: [client.name, `Įm. k. ${client.code}`] },
    ],
    tables: [
      {
        columns: ["Dokumentas", "Būsena"],
        figures: false,
        rows: [
          { cells: ["Darbo sutartis", "Parengta pagal jūsų šabloną"], mark: "checked" },
          { cells: ["Įsakymas dėl priėmimo į darbą", "Parengtas"], mark: "checked" },
          { cells: ["Pranešimas „Sodrai“", "Parengtas pateikti"], mark: "checked" },
          { cells: ["Supažindinimas su darbo tvarkos taisyklėmis", "Supažindinimo lapas parengtas"], mark: "checked" },
          { cells: ["Banko sąskaita darbo užmokesčiui", "Nurodyta anketoje"], mark: "checked" },
          { cells: ["Darbuotojų saugos ir sveikatos instruktažas", "Nenurodyta, kas jį praves"], mark: "open" },
        ],
      },
    ],
    remarks: [
      { label: "Darbo laiko režimas", value: "Suminė darbo laiko apskaita" },
      { label: "Išbandymo laikotarpis", value: "3 mėn." },
    ],
    open: "Kas ir kada pirmąją darbo dieną praves darbuotojų saugos ir sveikatos instruktažą?",
    checkedOn: "2026-12-11",
  },
  en: {
    caption: "A new employee’s paperwork",
    title: "Onboarding documents",
    meta: "2026-12-11",
    parties: [
      { label: "Employee", lines: ["Vardenis Pavardenis", "Warehouse operator", "Starts 2026-12-15"] },
      { label: "Employer", lines: [client.name, `Co. code ${client.code}`] },
    ],
    tables: [
      {
        columns: ["Document", "Status"],
        figures: false,
        rows: [
          { cells: ["Employment contract", "Drafted from your template"], mark: "checked" },
          { cells: ["Hiring order", "Drafted"], mark: "checked" },
          { cells: ["Sodra notice", "Ready to submit"], mark: "checked" },
          { cells: ["Work rules acknowledgement", "Sheet drafted"], mark: "checked" },
          { cells: ["Bank account for pay", "Taken from the form"], mark: "checked" },
          { cells: ["Health and safety briefing", "Nobody named to give it"], mark: "open" },
        ],
      },
    ],
    remarks: [
      { label: "Working time", value: "Hours averaged over a reference period" },
      { label: "Probation", value: "3 months" },
    ],
    open: "Who gives the health and safety briefing on the first day, and when?",
    checkedOn: "2026-12-11",
  },
});

/* KYC and AML: the file note on a new customer, sanctions clear, one
 * possible PEP match, and the decision left to the compliance officer. */
export const kycNoteDocument: Localized<WorkDocument> = localized<WorkDocument>({
  lt: {
    caption: "Naujo kliento bylos peržiūros pažyma",
    title: "KYC bylos peržiūros pažyma",
    meta: "Byla Nr. K-0291, 2026-11-18",
    parties: [
      { label: "Klientas", lines: ["UAB „Naujas klientas“", "Įm. k. 333333333", "Didmeninė prekyba"] },
      { label: "Naudos gavėjas", lines: ["Vardenė Pavardenė", "Valdo 100 % akcijų"] },
    ],
    tables: [
      {
        columns: ["Patikra", "Rezultatas"],
        figures: false,
        rows: [
          { cells: ["Bylos išsamumas", "Yra visi jūsų politikos reikalaujami dokumentai"], mark: "checked" },
          { cells: ["Tapatybės dokumentas", "Galioja iki 2029-04-30"], mark: "checked" },
          { cells: ["Registrų duomenys", "Sutampa su anketa"], mark: "checked" },
          { cells: ["ES sankcijų sąrašai", "Sutapimų nėra"], mark: "checked" },
          { cells: ["JT sankcijų sąrašai", "Sutapimų nėra"], mark: "checked" },
          { cells: ["PEP duomenys", "Galimas sutapimas (panašus vardas)"], mark: "open" },
        ],
      },
    ],
    remarks: [
      { label: "Rizikos įvertinimas", value: "Vidutinė rizika pagal jūsų taisykles" },
      { label: "Rekomendacija", value: "Patikslinti PEP sutapimą prieš priimant klientą" },
      { label: "Galutinis sprendimas", value: "Priima jūsų atitikties pareigūnas" },
    ],
    open: "Naudos gavėjos vardas panašus į PEP sąraše esančio asmens vardą. Ar tai tas pats asmuo?",
    checkedOn: "2026-11-19",
  },
  en: {
    caption: "The file note on a new customer",
    title: "KYC file review note",
    meta: "File K-0291, 2026-11-18",
    parties: [
      { label: "Customer", lines: ["UAB „Naujas klientas“", "Co. code 333333333", "Wholesale trade"] },
      { label: "Beneficial owner", lines: ["Vardenė Pavardenė", "Holds 100 % of the shares"] },
    ],
    tables: [
      {
        columns: ["Check", "Result"],
        figures: false,
        rows: [
          { cells: ["File complete", "Every document the policy asks for is there"], mark: "checked" },
          { cells: ["Identity document", "Valid until 2029-04-30"], mark: "checked" },
          { cells: ["Register data", "Agrees with the questionnaire"], mark: "checked" },
          { cells: ["EU sanctions lists", "No match"], mark: "checked" },
          { cells: ["UN sanctions lists", "No match"], mark: "checked" },
          { cells: ["PEP data", "Possible match (a similar name)"], mark: "open" },
        ],
      },
    ],
    remarks: [
      { label: "Risk score", value: "Medium under your rules" },
      { label: "Recommendation", value: "Resolve the PEP match before onboarding" },
      { label: "Final decision", value: "Your compliance officer" },
    ],
    open: "The beneficial owner’s name is close to a person on the PEP list. Is it the same person?",
    checkedOn: "2026-11-19",
  },
});
