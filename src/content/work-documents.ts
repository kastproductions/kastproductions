import { type Localized, localized } from "./locale";

/* ---------------------------------------------------------------------------
 * The work pages' documents
 *
 * Each work page shows the work itself as a paper in its first screen
 * (ADR-0011, spec "Work pages"): an invoice and the entry it became, an
 * invoice matched to its order, a payslip, an order confirmation, a
 * month-end variance table, a KYC file note. Every one is made up, and the
 * page labels it as an example (`Artefact` in `src/components/document.tsx`).
 *
 * The rules every document keeps:
 *
 * - Nobody in it is real but the checker. The companies are UAB „Pavyzdys“,
 *   UAB „Jūsų įmonė“ and UAB „Naujas klientas“, the people Vardenis
 *   Pavardenis and Vardenė Pavardenė, the Lithuanian placeholder names.
 * - A company code or VAT code is one repeated digit (111111111,
 *   LT222222222222), so it can never match an entry in the register;
 *   `tests/examples.test.ts` holds that.
 * - A currency is named in a column or a row heading, never beside a figure,
 *   because no page prints a euro amount (`tests/languages.test.ts`).
 * - Its sums add up, its rates are the ones a Lithuanian document of 2026
 *   prints (PVM 21 %, GPM 20 %, employee Sodra 12,52 % and 6,98 %, employer
 *   Sodra 1,77 %), and one line in each waits for the client's decision:
 *   the hand-back's open question, which the checker never answers alone.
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
    meta: "Serija PVZ Nr. 00977 · 2026-11-14",
    parties: [
      { label: "Pardavėjas", lines: [seller.name, `Įm. k. ${seller.code}`, `PVM k. ${seller.vat}`] },
      { label: "Pirkėjas", lines: [client.name, `Įm. k. ${client.code}`, `PVM k. ${client.vat}`] },
    ],
    tables: [
      {
        columns: ["Prekė ar paslauga", "Kiekis", "Suma, Eur"],
        figures: true,
        rows: [{ cells: ["Projektų valdymo programos licencija, 12 mėn.", "1", sum("1200,00")], mark: "checked" }],
        foot: [
          ["Suma be PVM", "", sum("1200,00")],
          ["PVM 21 %", "", "252,00"],
          ["Iš viso", "", sum("1452,00")],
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
    open: "Metinę programos licenciją apskaityti sąnaudomis ar nematerialiuoju turtu?",
    checkedOn: "2026-12-02",
  },
  en: {
    caption: "An incoming invoice and its ledger entry",
    title: "VAT invoice",
    meta: "Series PVZ No. 00977 · 2026-11-14",
    parties: [
      { label: "Seller", lines: [seller.name, `Co. code ${seller.code}`, `VAT code ${seller.vat}`] },
      { label: "Buyer", lines: [client.name, `Co. code ${client.code}`, `VAT code ${client.vat}`] },
    ],
    tables: [
      {
        columns: ["Goods or service", "Qty", "Amount, EUR"],
        figures: true,
        rows: [{ cells: ["Project management software licence, 12 months", "1", sum("1200,00")], mark: "checked" }],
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

/* Invoice processing: an incoming invoice matched line by line to its
 * order and the goods received note; the price does not agree. */
export const invoiceMatchDocument: Localized<WorkDocument> = localized<WorkDocument>({
  lt: {
    caption: "Gauta sąskaita, sutikrinta su užsakymu",
    title: "Sąskaitos ir užsakymo sutikrinimas",
    meta: "Sąskaita PVZ Nr. 01845 · 2026-11-21",
    parties: [
      { label: "Tiekėjas", lines: [seller.name, `Įm. k. ${seller.code}`, `PVM k. ${seller.vat}`] },
      { label: "Užsakymas", lines: ["Nr. UŽS-0412", "2026-11-03", "Prekių gavimas 2026-11-19"] },
    ],
    tables: [
      {
        columns: ["Kartoninė dėžė 40×30×30 cm", "Užsakyme", "Sąskaitoje"],
        figures: true,
        rows: [
          { cells: ["Kiekis, vnt.", "400", "400"], mark: "checked" },
          { cells: ["Gauta, vnt.", "400", "400"], mark: "checked" },
          { cells: ["Vieneto kaina, Eur", "1,20", "1,32"], mark: "open" },
          { cells: ["Suma be PVM, Eur", "480,00", "528,00"], mark: "open" },
          { cells: ["Apmokėjimo terminas, d.", "30", "30"], mark: "checked" },
        ],
      },
    ],
    remarks: [
      { label: "Dublikatų paieška", value: "Ši sąskaita anksčiau negauta" },
      { label: "Tiekėjo banko sąskaita", value: "Sutampa su ankstesnėmis" },
    ],
    open: "Sąskaitoje vieneto kaina didesnė nei užsakyme. Patvirtinti ar grąžinti tiekėjui?",
    checkedOn: "2026-11-24",
  },
  en: {
    caption: "An incoming invoice, matched to its order",
    title: "Invoice and order match",
    meta: "Invoice PVZ No. 01845 · 2026-11-21",
    parties: [
      { label: "Supplier", lines: [seller.name, `Co. code ${seller.code}`, `VAT code ${seller.vat}`] },
      { label: "Purchase order", lines: ["No. UŽS-0412", "2026-11-03", "Goods received 2026-11-19"] },
    ],
    tables: [
      {
        columns: ["Cardboard box 40×30×30 cm", "Order", "Invoice"],
        figures: true,
        rows: [
          { cells: ["Quantity, pcs", "400", "400"], mark: "checked" },
          { cells: ["Received, pcs", "400", "400"], mark: "checked" },
          { cells: ["Unit price, EUR", "1,20", "1,32"], mark: "open" },
          { cells: ["Net amount, EUR", "480,00", "528,00"], mark: "open" },
          { cells: ["Payment terms, days", "30", "30"], mark: "checked" },
        ],
      },
    ],
    remarks: [
      { label: "Duplicate search", value: "Not received before" },
      { label: "Supplier’s bank account", value: "Same as on earlier invoices" },
    ],
    open: "The invoice’s unit price is higher than the order’s. Approve it, or send it back?",
    checkedOn: "2026-11-24",
  },
});

/* Payroll: one employee's payslip, gross to net, with the income tax and
 * Sodra rows and six hours of overtime nobody approved. Gross 3 000,00 is
 * above the line where the tax-free amount (NPD) runs out, so GPM is a flat
 * 20 % of it. */
export const payslipDocument: Localized<WorkDocument> = localized<WorkDocument>({
  lt: {
    caption: "Darbuotojo algalapis prieš išmokant atlyginimą",
    title: "Algalapis",
    meta: "2026 m. lapkritis",
    parties: [
      { label: "Darbuotojas", lines: ["Vardenis Pavardenis", "Sandėlio vadovas", "Darbo dienų: 20"] },
      { label: "Darbdavys", lines: [client.name, `Įm. k. ${client.code}`] },
    ],
    tables: [
      {
        columns: ["Priskaičiuota", "Suma, Eur"],
        figures: true,
        rows: [
          { cells: ["Pagrindinis darbo užmokestis", sum("2700,00")], mark: "checked" },
          { cells: ["Priedas už papildomas pareigas", "300,00"], mark: "checked" },
          { cells: ["Viršvalandžiai, 6 val.", "Nepatvirtinti"], mark: "open" },
        ],
        foot: [["Iš viso priskaičiuota", sum("3000,00")]],
      },
      {
        columns: ["Išskaičiuota", "Suma, Eur"],
        figures: true,
        rows: [
          { cells: ["GPM 20 %", "600,00"], mark: "checked" },
          { cells: ["„Sodros“ VSD įmoka 12,52 %", "375,60"], mark: "checked" },
          { cells: ["PSD įmoka 6,98 %", "209,40"], mark: "checked" },
        ],
        foot: [
          ["Iš viso išskaičiuota", sum("1185,00")],
          ["Išmokėti", sum("1815,00")],
        ],
      },
      {
        columns: ["Darbdavio sąnaudos", "Suma, Eur"],
        figures: true,
        rows: [{ cells: ["„Sodros“ įmokos 1,77 %", "53,10"], mark: "checked" }],
      },
    ],
    open: "Žiniaraštyje 6 val. viršvalandžių, kurių vadovas nepatvirtino. Apmokėti?",
    checkedOn: "2026-12-03",
  },
  en: {
    caption: "An employee’s payslip before it is paid",
    title: "Payslip",
    meta: "November 2026",
    parties: [
      { label: "Employee", lines: ["Vardenis Pavardenis", "Warehouse manager", "Working days: 20"] },
      { label: "Employer", lines: [client.name, `Co. code ${client.code}`] },
    ],
    tables: [
      {
        columns: ["Earnings", "Amount, EUR"],
        figures: true,
        rows: [
          { cells: ["Base salary", sum("2700,00")], mark: "checked" },
          { cells: ["Allowance for extra duties", "300,00"], mark: "checked" },
          { cells: ["Overtime, 6 h", "Not approved"], mark: "open" },
        ],
        foot: [["Gross pay", sum("3000,00")]],
      },
      {
        columns: ["Deductions", "Amount, EUR"],
        figures: true,
        rows: [
          { cells: ["Income tax (GPM) 20 %", "600,00"], mark: "checked" },
          { cells: ["Sodra social insurance (VSD) 12,52 %", "375,60"], mark: "checked" },
          { cells: ["Health insurance (PSD) 6,98 %", "209,40"], mark: "checked" },
        ],
        foot: [
          ["Total deductions", sum("1185,00")],
          ["Net pay", sum("1815,00")],
        ],
      },
      {
        columns: ["Employer’s cost", "Amount, EUR"],
        figures: true,
        rows: [{ cells: ["Sodra contributions 1,77 %", "53,10"], mark: "checked" }],
      },
    ],
    open: "The timesheet shows 6 hours of overtime the manager has not approved. Pay it?",
    checkedOn: "2026-12-03",
  },
});

/* Order administration: the confirmation drafted for a customer's order,
 * one line short in stock. */
export const orderConfirmationDocument: Localized<WorkDocument> = localized<WorkDocument>({
  lt: {
    caption: "Užsakymo patvirtinimas klientui, dar neišsiųstas",
    title: "Užsakymo patvirtinimas",
    meta: "Nr. UŽS-0533 · 2026-11-20",
    parties: [
      { label: "Pardavėjas", lines: [client.name, `Įm. k. ${client.code}`, `PVM k. ${client.vat}`] },
      { label: "Pirkėjas", lines: [seller.name, `Įm. k. ${seller.code}`, seller.address] },
    ],
    tables: [
      {
        columns: ["Prekė", "Kiekis", "Kaina", "Suma, Eur"],
        figures: true,
        rows: [
          { cells: ["Metalinė lentyna, 180 cm", "12 vnt.", "45,00", "540,00"], mark: "checked" },
          { cells: ["Lentynų tvirtinimo komplektas", "12 vnt.", "6,50", "78,00"], mark: "checked" },
          { cells: ["Darbo stalas 160×80 cm", "4 vnt.", "189,00", "756,00"], mark: "open" },
        ],
        foot: [
          ["Suma be PVM", "", "", sum("1374,00")],
          ["PVM 21 %", "", "", "288,54"],
          ["Iš viso", "", "", sum("1662,54")],
        ],
      },
    ],
    remarks: [
      { label: "Kainos", value: "Pagal 2026 m. kainoraštį" },
      { label: "Pristatymo data", value: "2026-11-27" },
    ],
    open: "Sandėlyje yra tik 2 darbo stalai iš 4. Pristatyti dalį ar nukelti datą?",
    checkedOn: "2026-11-20",
  },
  en: {
    caption: "An order confirmation for a customer, not yet sent",
    title: "Order confirmation",
    meta: "No. UŽS-0533 · 2026-11-20",
    parties: [
      { label: "Seller", lines: [client.name, `Co. code ${client.code}`, `VAT code ${client.vat}`] },
      { label: "Buyer", lines: [seller.name, `Co. code ${seller.code}`, seller.address] },
    ],
    tables: [
      {
        columns: ["Item", "Qty", "Price", "Amount, EUR"],
        figures: true,
        rows: [
          { cells: ["Metal shelving unit, 180 cm", "12 pcs", "45,00", "540,00"], mark: "checked" },
          { cells: ["Shelf fixing kit", "12 pcs", "6,50", "78,00"], mark: "checked" },
          { cells: ["Work table 160×80 cm", "4 pcs", "189,00", "756,00"], mark: "open" },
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

/* Financial reporting: the month's operating result against budget, each
 * variance explained from the entries but one. */
export const varianceDocument: Localized<WorkDocument> = localized<WorkDocument>({
  lt: {
    caption: "Mėnesio rezultatų nuokrypiai nuo biudžeto",
    title: "Nuokrypių analizė",
    meta: "2026 m. lapkritis",
    parties: [
      { label: "Įmonė", lines: [client.name, `Įm. k. ${client.code}`] },
      { label: "Palyginta su", lines: ["2026 m. biudžetu", "Reikšmingumo riba: 5 tūkst."] },
    ],
    tables: [
      {
        columns: ["Tūkst. Eur", "Faktas", "Biudžetas", "Nuokrypis"],
        figures: true,
        rows: [
          { cells: ["Pardavimo pajamos", "412,6", "400,0", "+12,6"], mark: "checked" },
          { cells: ["Pardavimo savikaina", "−248,1", "−240,0", "−8,1"], mark: "checked" },
          { cells: ["Rinkodaros sąnaudos", "−38,4", "−22,0", "−16,4"], mark: "open" },
          { cells: ["Personalo sąnaudos", "−71,9", "−72,5", "+0,6"], mark: "checked" },
          { cells: ["Kitos veiklos sąnaudos", "−19,7", "−21,0", "+1,3"], mark: "checked" },
        ],
        foot: [["Veiklos pelnas", "34,5", "44,5", "−10,0"]],
      },
    ],
    remarks: [
      { label: "Pardavimo pajamos", value: "Du nauji klientai nuo spalio" },
      { label: "Pardavimo savikaina", value: "Didėja kartu su pardavimais" },
    ],
    open: "Rinkodaros sąnaudos 16,4 tūkst. viršija biudžetą. Vienkartinė kampanija ar nauja kryptis?",
    checkedOn: "2026-12-04",
  },
  en: {
    caption: "The month’s results against budget",
    title: "Variance analysis",
    meta: "November 2026",
    parties: [
      { label: "Company", lines: [client.name, `Co. code ${client.code}`] },
      { label: "Compared with", lines: ["The 2026 budget", "Materiality: 5 thousand"] },
    ],
    tables: [
      {
        columns: ["EUR thousand", "Actual", "Budget", "Variance"],
        figures: true,
        rows: [
          { cells: ["Revenue", "412,6", "400,0", "+12,6"], mark: "checked" },
          { cells: ["Cost of sales", "−248,1", "−240,0", "−8,1"], mark: "checked" },
          { cells: ["Marketing", "−38,4", "−22,0", "−16,4"], mark: "open" },
          { cells: ["Staff costs", "−71,9", "−72,5", "+0,6"], mark: "checked" },
          { cells: ["Other operating costs", "−19,7", "−21,0", "+1,3"], mark: "checked" },
        ],
        foot: [["Operating profit", "34,5", "44,5", "−10,0"]],
      },
    ],
    remarks: [
      { label: "Revenue", value: "Two new customers since October" },
      { label: "Cost of sales", value: "Rises with revenue" },
    ],
    open: "Marketing is 16,4 thousand over budget. A one-off campaign, or a new direction?",
    checkedOn: "2026-12-04",
  },
});

/* KYC and AML: the file note on a new customer, sanctions clear, one
 * possible PEP match, and the decision left to the compliance officer. */
export const kycNoteDocument: Localized<WorkDocument> = localized<WorkDocument>({
  lt: {
    caption: "Naujo kliento bylos peržiūros pažyma",
    title: "KYC bylos peržiūros pažyma",
    meta: "Byla K-0291 · 2026-11-18",
    parties: [
      { label: "Klientas", lines: ["UAB „Naujas klientas“", "Įm. k. 333333333", "Didmeninė prekyba"] },
      { label: "Naudos gavėjas", lines: ["Vardenė Pavardenė", "Valdo 100 % akcijų"] },
    ],
    tables: [
      {
        columns: ["Patikra", "Rezultatas"],
        figures: false,
        rows: [
          { cells: ["Bylos išsamumas", "Visi politikos reikalaujami dokumentai yra"], mark: "checked" },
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
      { label: "Galutinis sprendimas", value: "Jūsų atitikties pareigūnas" },
    ],
    open: "Naudos gavėjos vardas panašus į PEP sąraše esančio asmens vardą. Ar tai tas pats asmuo?",
    checkedOn: "2026-11-19",
  },
  en: {
    caption: "The file note on a new customer",
    title: "KYC file review note",
    meta: "File K-0291 · 2026-11-18",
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
    open: "The beneficial owner’s name is close to a person on the PEP list. The same person, or not?",
    checkedOn: "2026-11-19",
  },
});
