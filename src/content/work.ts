import { type Locale, type Localized, localized } from "./locale";
import { type PageRecord, twinPages } from "./records";
import { trial } from "./site";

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
      lt: "suveda pirminius dokumentus, registruoja pirkimo ir pardavimo sąskaitas faktūras, suderina banko išrašus, parengia mėnesio PVM deklaraciją ir i.SAF rinkmeną",
      en: "enters source documents, posts purchase and sales invoices, reconciles the bank, prepares the monthly VAT return and i.SAF file",
    }),
  },
  {
    name: localized({ lt: "Sąskaitų apdorojimas", en: "Invoice processing" }),
    summary: localized({
      lt: "nuskaito gaunamas sąskaitas, sutikrina jas su užsakymais, užregistruoja ir primena apie pradelstus mokėjimus",
      en: "reads incoming invoices, matches them to orders, posts them and chases overdue payments",
    }),
  },
  {
    name: localized({ lt: "Darbo užmokestis", en: "Payroll" }),
    summary: localized({
      lt: "apskaičiuoja darbo užmokestį ir atostoginius, tvarko darbo laiko žiniaraščius, parengia pranešimus „Sodrai“ ir deklaracijas VMI",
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
      lt: "atlieka pirminę KYC bylų peržiūrą, sankcijų ir PEP patikras, peržiūri operacijų stebėsenos įspėjimus; galutinį sprendimą priima jūsų atitikties pareigūnas",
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
      lt: "rengia darbo sutartis, įsakymus ir pranešimus „Sodrai“, tvarko darbo laiko žiniaraščius ir atostogų apskaitą",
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

/* ---------------------------------------------------------------------------
 * The work pages
 *
 * Six kinds of work have a page of their own in each language, drawn by one
 * component (`src/components/pages/work-page.tsx`), so their words live here, on
 * the work they describe, rather than in a route file (ADR-0004).
 *
 * The facts are the outreach's (`scripts/emails.py` and the role notes in
 * `scripts/classify.py` of the lead pipeline): what the agent does, and who
 * keeps the sign-off. The agent works in the system the client already
 * uses, so no page names an accounting product. Every hand-back is made up,
 * and the page labels it as an example.
 * ------------------------------------------------------------------------- */
export type WorkPageCopy = {
  /* The page's h1 and the paragraph under it. */
  heading: string;
  lede: string;
  /* What the client sends, one item a line. */
  send: string[];
  /* What the agent does, in the order it does it. */
  steps: { title: string; body: string }[];
  /* What the checker checks before anything goes back. */
  checks: string[];
  /* Where the agent stops and waits for a person. */
  stops: string[];
  /* Who at the client keeps the sign-off the law or their own rules put on
   * a person (CONTEXT.md, "Signatory"), or `null` where no one does. */
  signatory: string | null;
  /* A made-up hand-back: what was done, and what waits for the client. */
  example: { title: string; done: string[]; waiting: string[] };
};

export type WorkPage = {
  /* The kind of work the page is about, from `work`. */
  work: Work;
  record: Localized<PageRecord>;
  copy: Localized<WorkPageCopy>;
};

/* The kind of work of this English name. A name that matches nothing fails
 * the build, so a page cannot drift away from the list it belongs to. */
function workNamed(en: string): Work {
  const found = work.find((item) => item.name.en === en);
  if (!found) throw new Error(`No work is named "${en}".`);
  return found;
}

export const workPageList: WorkPage[] = [
  {
    work: workNamed("Bookkeeping"),
    record: twinPages({
      lt: {
        path: "/buhalterine-apskaita",
        title: "Buhalterinės apskaitos paslaugos su AI",
        name: "Buhalterinė apskaita",
        description:
          "Pirminiai dokumentai, sąskaitos faktūros, banko išrašų suderinimas, PVM deklaracija ir i.SAF. Atlieka AI agentas, tikrina žmogus. Dvi savaitės nemokamai.",
        date: "2026-12-13",
      },
      en: {
        path: "/en/bookkeeping",
        title: "Bookkeeping services, done with AI",
        name: "Bookkeeping",
        description:
          "Source documents, purchase and sales invoices, bank reconciliation, the VAT return and i.SAF. An AI agent does it, a person checks it. Two weeks free.",
        date: "2026-12-13",
      },
    }),
    copy: localized<WorkPageCopy>({
      lt: {
        heading: "Buhalterinė apskaita, atlikta ir patikrinta kiekvieną mėnesį.",
        lede: "AI agentas suveda pirminius dokumentus, registruoja pirkimo ir pardavimo sąskaitas faktūras, suderina banko išrašus ir parengia PVM deklaraciją bei i.SAF rinkmeną. Kiekvieną rezultatą patikrinu aš, o deklaraciją pateikia jūsų atsakingas asmuo.",
        send: [
          "Pirkimo ir pardavimo sąskaitas faktūras: PDF failus, nuotraukas ar e. sąskaitas, kaip jas gaunate dabar",
          "Mėnesio banko išrašus",
          "Kitus pirminius dokumentus: kasos čekius, avanso apyskaitas, sutartis, jei jos turi įtakos apskaitos įrašams",
          "Prieigą prie apskaitos sistemos, kurią jau naudojate",
        ],
        steps: [
          {
            title: "Surenka dokumentus",
            body: "Agentas paima mėnesio dokumentus iš sutartos el. pašto dėžutės ar aplanko ir patikrina, ar nė vieno netrūksta ir ar nėra pasikartojančių.",
          },
          {
            title: "Nuskaito ir suveda",
            body: "Iš kiekvieno dokumento nuskaito tiekėjo ar pirkėjo duomenis, datą, sumas, PVM tarifą ir kodą, tada suveda įrašą į jūsų apskaitos sistemą pagal jūsų sąskaitų planą.",
          },
          {
            title: "Suderina banko išrašus",
            body: "Kiekvieną banko operaciją susieja su sąskaita ar kitu dokumentu. Operacijos, kurioms dokumento nėra, surašomos į atskirą sąrašą.",
          },
          {
            title: "Parengia PVM deklaraciją ir i.SAF",
            body: "Iš užregistruotų sąskaitų parengia mėnesio PVM deklaracijos (FR0600) juodraštį bei i.SAF rinkmeną ir jas tarpusavyje sutikrina.",
          },
          {
            title: "Perduoda patikrinti",
            body: "Atliktą darbą agentas perduoda man kartu su neaiškių vietų sąrašu. Patikrinu ir grąžinu jums.",
          },
        ],
        checks: [
          "Ar kiekvienas įrašas atitinka dokumentą: sumos, datos, PVM tarifas ir kodas",
          "Ar nė viena sąskaita neužregistruota du kartus",
          "Ar banko likutis mėnesio pabaigoje sutampa su apskaitos likučiu",
          "Ar PVM deklaracijos sumos sutampa su i.SAF rinkmena ir apskaitos registrais",
        ],
        stops: [
          "Dokumentas neaiškus arba jo trūksta: agentas klausia jūsų",
          "Operacijai reikia sprendimo, kurio jūsų taisyklės nenumato, pavyzdžiui, kaip apskaityti naujos rūšies išlaidas",
          "Įrašas keistų jau uždarytą laikotarpį",
        ],
        signatory:
          "Jūsų vyriausiasis buhalteris arba mokesčių specialistas: jis patvirtina PVM deklaraciją bei i.SAF rinkmeną ir pateikia jas VMI.",
        example: {
          title: "Lapkričio apskaita",
          done: [
            "Pirkimo ir pardavimo sąskaitos užregistruotos",
            "Banko išrašas suderintas su apskaita",
            "PVM deklaracijos (FR0600) juodraštis parengtas",
            "i.SAF rinkmena parengta ir sutikrinta su deklaracija",
          ],
          waiting: [
            "Mokėjimas tiekėjui, kurio sąskaita dar negauta",
            "Nauja programinės įrangos licencija: sąnaudos ar nematerialusis turtas?",
          ],
        },
      },
      en: {
        heading: "Bookkeeping, done and checked every month.",
        lede: "An AI agent enters your source documents, posts purchase and sales invoices, reconciles the bank and prepares the VAT return and the i.SAF file. I check every result, and the person responsible at your company submits the return.",
        send: [
          "Purchase and sales invoices: PDFs, photos or e-invoices, however they reach you today",
          "The month’s bank statements",
          "Other source documents: till receipts, expense reports, and contracts where they change an entry",
          "Access to the accounting system you already use",
        ],
        steps: [
          {
            title: "Collects the documents",
            body: "The agent takes the month’s documents from the agreed mailbox or folder and checks that none is missing and none appears twice.",
          },
          {
            title: "Reads and enters them",
            body: "From each document it reads the supplier or customer, the date, the amounts, the VAT rate and code, and enters it in your accounting system against your chart of accounts.",
          },
          {
            title: "Reconciles the bank",
            body: "It matches every bank transaction to an invoice or another document. Transactions with no document go on a separate list.",
          },
          {
            title: "Prepares the VAT return and i.SAF",
            body: "From the posted invoices it drafts the monthly VAT return (FR0600) and the i.SAF file, and checks one against the other.",
          },
          {
            title: "Hands it over for checking",
            body: "The agent hands me everything it did, with a list of what is unclear. I check it and send it back to you.",
          },
        ],
        checks: [
          "Every entry against its document: amounts, dates, VAT rate and code",
          "No invoice posted twice",
          "The bank balance against the ledger at month end",
          "The VAT return’s totals against the i.SAF file and the ledgers",
        ],
        stops: [
          "A document is unclear or missing: the agent asks you",
          "A transaction needs a decision your rules do not cover, such as how to treat a new kind of expense",
          "An entry would change a period that is already closed",
        ],
        signatory:
          "Your chief accountant or tax specialist, who approves the VAT return and the i.SAF file and submits them to the VMI.",
        example: {
          title: "November bookkeeping",
          done: [
            "Purchase and sales invoices posted",
            "Bank statement reconciled with the ledger",
            "VAT return (FR0600) drafted",
            "i.SAF file prepared and checked against the return",
          ],
          waiting: [
            "A payment to a supplier whose invoice has not arrived",
            "A new software licence: an expense or an intangible asset?",
          ],
        },
      },
    }),
  },
  {
    work: workNamed("Invoice processing"),
    record: twinPages({
      lt: {
        path: "/saskaitu-apdorojimas",
        title: "Sąskaitų apdorojimo paslauga su AI",
        name: "Sąskaitų apdorojimas",
        description:
          "Gaunamos sąskaitos nuskaitomos, sutikrinamos su užsakymais ir užregistruojamos, o apie pradelstus mokėjimus primenama. Kiekvieną rezultatą patikrina žmogus.",
        date: "2026-12-13",
      },
      en: {
        path: "/en/invoice-processing",
        title: "Invoice processing, done with AI",
        name: "Invoice processing",
        description:
          "Incoming invoices read, matched to orders and posted, and overdue payments chased. An AI agent does the work and a person checks every result.",
        date: "2026-12-13",
      },
    }),
    copy: localized<WorkPageCopy>({
      lt: {
        heading: "Sąskaitos nuskaitytos, sutikrintos ir užregistruotos.",
        lede: "AI agentas nuskaito gaunamas sąskaitas, sutikrina jas su užsakymais, užregistruoja jūsų sistemoje ir primena klientams apie pradelstus mokėjimus. Kiekvieną rezultatą patikrinu aš, o mokėjimus tvirtinate jūs.",
        send: [
          "Gaunamas sąskaitas: el. pašto dėžutę ar aplanką, į kurį jos patenka",
          "Užsakymus ir, jei juos turite, prekių gavimo dokumentus",
          "Pardavimo sąskaitų ir apmokėjimų sąrašą, iš kurio matyti, kurios sąskaitos pradelstos",
          "Priminimų tvarką: kada, kam ir kokiu tonu rašyti",
          "Prieigą prie sistemos, kurią jau naudojate",
        ],
        steps: [
          {
            title: "Nuskaito sąskaitą",
            body: "Agentas nuskaito sąskaitos duomenis: tiekėją, numerį, datą, eilutes, sumas ir PVM. Nesvarbu, ar sąskaita gauta PDF failu, nuotrauka ar kaip e. sąskaita.",
          },
          {
            title: "Sutikrina su užsakymu",
            body: "Sąskaitą sutikrina su užsakymu ir, jei yra, su prekių gavimo dokumentu: kiekiai, kainos ir sąlygos turi sutapti.",
          },
          {
            title: "Patikrina, ar nėra dublikatų",
            body: "Patikrina, ar ta pati sąskaita nebuvo gauta ar užregistruota anksčiau.",
          },
          {
            title: "Užregistruoja",
            body: "Su užsakymu sutampančią sąskaitą užregistruoja jūsų sistemoje, priskiria tinkamai apskaitos sąskaitai ir PVM kodui ir nurodo apmokėjimo terminą.",
          },
          {
            title: "Primena apie pradelstus mokėjimus",
            body: "Pagal jūsų nustatytą tvarką parengia priminimus klientams, kurių mokėjimai vėluoja, ir stebi, kas jau sumokėjo.",
          },
          {
            title: "Perduoda patikrinti",
            body: "Viską perduoda man kartu su neatitikimų sąrašu. Patikrinu ir grąžinu jums.",
          },
        ],
        checks: [
          "Ar sąskaitos duomenys nuskaityti teisingai: tiekėjas, sumos, PVM",
          "Ar sąskaita sutampa su užsakymu, o kiekvienas neatitikimas pažymėtas",
          "Ar nėra dublikatų",
          "Ar priminimas siunčiamas tik tam, kas tikrai nesumokėjo",
        ],
        stops: [
          "Sąskaita nesutampa su užsakymu: skiriasi kaina, kiekis ar sąlygos",
          "Tiekėjas naujas arba pasikeitė jo banko sąskaita",
          "Priminimo neužtenka: reikia sudaryti mokėjimo grafiką arba perduoti skolą išieškoti",
        ],
        signatory:
          "Jūsų įmonės darbuotojas, kuris tvirtina mokėjimus. Agentas pats jokių mokėjimų neatlieka.",
        example: {
          title: "Savaitės sąskaitos",
          done: [
            "Gautos sąskaitos nuskaitytos ir sutikrintos su užsakymais",
            "Sutampančios sąskaitos užregistruotos su apmokėjimo terminais",
            "Rastas vienas dublikatas; jis neužregistruotas",
            "Priminimai parengti trims klientams, kurių mokėjimai vėluoja",
          ],
          waiting: [
            "Sąskaitoje kaina didesnė nei užsakyme: patvirtinti ar grąžinti tiekėjui?",
            "Tiekėjas nurodė naują banko sąskaitą: prieš mokėdami pasitikrinkite ją telefonu",
          ],
        },
      },
      en: {
        heading: "Invoices read, matched and posted.",
        lede: "An AI agent reads your incoming invoices, matches them to orders, posts them in your system and reminds customers about overdue payments. I check every result, and you approve the payments.",
        send: [
          "Your incoming invoices: the mailbox or folder they arrive in",
          "Your purchase orders and, where you keep them, goods received notes",
          "The list of sales invoices and payments that shows what is overdue",
          "Your reminder rules: when to write, to whom, and in what tone",
          "Access to the system you already use",
        ],
        steps: [
          {
            title: "Reads the invoice",
            body: "The agent reads the supplier, invoice number, date, lines, amounts and VAT, whether the invoice came as a PDF, a photo or an e-invoice.",
          },
          {
            title: "Matches it to the order",
            body: "It matches the invoice to the purchase order and, where there is one, the goods received note: quantities, prices and terms must agree.",
          },
          {
            title: "Checks for duplicates",
            body: "It checks that the same invoice has not been received or posted before.",
          },
          {
            title: "Posts it",
            body: "An invoice that matches is posted in your system to the right account and VAT code, with its due date.",
          },
          {
            title: "Chases late payments",
            body: "Following your rules, it drafts reminders to customers whose payments are late, and tracks who has paid.",
          },
          {
            title: "Hands it over for checking",
            body: "It hands me everything with a list of mismatches. I check it and send it back to you.",
          },
        ],
        checks: [
          "The invoice data read correctly: supplier, amounts, VAT",
          "The invoice agrees with the order, and every mismatch is flagged",
          "No duplicates",
          "A reminder goes only to a customer who really has not paid",
        ],
        stops: [
          "An invoice does not match its order: the price, quantity or terms differ",
          "A supplier is new, or their bank account has changed",
          "A late payment needs more than a reminder: a payment plan, or handing it to collection",
        ],
        signatory:
          "The person at your company who approves payments. The agent pays nothing itself.",
        example: {
          title: "This week’s invoices",
          done: [
            "Incoming invoices read and matched to orders",
            "Matching invoices posted with their due dates",
            "One duplicate found and not posted",
            "Reminders drafted for three late customers",
          ],
          waiting: [
            "An invoice price is higher than the order: approve it or send it back?",
            "A supplier gave a new bank account: confirm it by phone before paying",
          ],
        },
      },
    }),
  },
  {
    work: workNamed("Payroll"),
    record: twinPages({
      lt: {
        path: "/darbo-uzmokestis",
        title: "Darbo užmokesčio skaičiavimas su AI",
        name: "Darbo užmokestis",
        description:
          "Darbo užmokestis ir atostoginiai apskaičiuoti, žiniaraščiai sudaryti, pranešimai „Sodrai“ ir deklaracijos VMI parengti. Skaičiuoja AI agentas, tikrina žmogus.",
        date: "2026-12-13",
      },
      en: {
        path: "/en/payroll",
        title: "Payroll and Sodra filings, done with AI",
        name: "Payroll",
        description:
          "Pay, timesheets and holiday pay calculated, and the Sodra and VMI filings prepared. An AI agent does the work and a person checks every result.",
        date: "2026-12-13",
      },
    }),
    copy: localized<WorkPageCopy>({
      lt: {
        heading: "Darbo užmokestis apskaičiuotas, deklaracijos parengtos.",
        lede: "AI agentas apskaičiuoja darbo užmokestį ir atostoginius pagal darbo laiko žiniaraščius ir parengia pranešimus „Sodrai“ bei deklaracijas VMI. Kiekvieną rezultatą patikrinu aš, o darbo užmokesčio žiniaraštį tvirtina ir pranešimus bei deklaracijas pateikia jūsų atsakingas asmuo.",
        send: [
          "Darbo laiko apskaitos žiniaraščius arba duomenis, iš kurių jie sudaromi",
          "Mėnesio pokyčius: priimtus ir atleistus darbuotojus, atostogas, ligos atvejus, priedus",
          "Darbo sutarčių sąlygas: darbo užmokestį, darbo laiko režimą, priedų skyrimo tvarką",
          "Prieigą prie darbo užmokesčio sistemos, kurią jau naudojate",
        ],
        steps: [
          {
            title: "Sudaro žiniaraščius",
            body: "Iš darbo laiko duomenų agentas sudaro žiniaraščius: dirbtas valandas, viršvalandžius, naktinį darbą, poilsio ir švenčių dienas.",
          },
          {
            title: "Apskaičiuoja darbo užmokestį",
            body: "Pagal sutarčių sąlygas apskaičiuoja kiekvieno darbuotojo darbo užmokestį, priedus, GPM ir „Sodros“ įmokas.",
          },
          {
            title: "Apskaičiuoja atostoginius ir ligos išmokas",
            body: "Atostoginius ir ligos išmoką už dienas, kurias apmoka darbdavys, apskaičiuoja pagal vidutinį darbo užmokestį.",
          },
          {
            title: "Parengia pranešimus ir deklaracijas",
            body: "Parengia mėnesio pranešimus „Sodrai“ ir GPM deklaraciją VMI, taip pat pranešimus apie priimtus ir atleistus darbuotojus.",
          },
          {
            title: "Perduoda patikrinti",
            body: "Algalapius, pranešimus ir deklaracijas perduoda man kartu su sąrašu, kas pasikeitė nuo praėjusio mėnesio. Patikrinu ir grąžinu jums.",
          },
        ],
        checks: [
          "Ar žiniaraščiai sutampa su atostogų, ligos ir priėmimo į darbą duomenimis",
          "Ar darbo užmokestis, GPM ir „Sodros“ įmokos apskaičiuoti pagal galiojančius tarifus ir sutarčių sąlygas",
          "Ar atostoginiai apskaičiuoti pagal teisingai nustatytą vidutinį darbo užmokestį",
          "Ar pranešimų ir deklaracijų sumos sutampa su algalapiais",
        ],
        stops: [
          "Sutartyje ar žiniaraštyje kas nors neaišku: agentas klausia jūsų",
          "Pokytis, kurio jūsų taisyklės nenumato: naujas priedas, išskaita ar sutarties pakeitimas",
          "Išskaita pagal antstolio patvarkymą ar kitas neįprastas atvejis",
        ],
        signatory:
          "Jūsų įmonės vadovas ar kitas atsakingas asmuo: jis tvirtina darbo užmokesčio žiniaraštį ir pateikia pranešimus „Sodrai“ bei deklaracijas VMI.",
        example: {
          title: "Lapkričio darbo užmokestis",
          done: [
            "Žiniaraščiai sudaryti visiems darbuotojams",
            "Darbo užmokestis, GPM ir „Sodros“ įmokos apskaičiuoti",
            "Atostoginiai apskaičiuoti dviem darbuotojams",
            "Pranešimai „Sodrai“ ir GPM deklaracija VMI parengti",
          ],
          waiting: [
            "Žiniaraštyje yra viršvalandžių, kurių vadovas nepatvirtino: apmokėti?",
            "Naujo darbuotojo sutartyje nenurodytas priedo dydis",
          ],
        },
      },
      en: {
        heading: "Payroll calculated, filings prepared.",
        lede: "An AI agent calculates pay and holiday pay from the timesheets and prepares the Sodra and VMI filings. I check every result, and the person responsible at your company approves the payroll and submits the filings.",
        send: [
          "Timesheets, or the data they are built from",
          "The month’s changes: joiners and leavers, holidays, sick leave, bonuses",
          "The terms of the employment contracts: pay, working time, bonus rules",
          "Access to the payroll system you already use",
        ],
        steps: [
          {
            title: "Builds the timesheets",
            body: "The agent turns the working-time data into timesheets: hours worked, overtime, night work, rest days and public holidays.",
          },
          {
            title: "Calculates pay",
            body: "From the contract terms it calculates each employee’s pay, bonuses, income tax and Sodra contributions.",
          },
          {
            title: "Calculates holiday and sick pay",
            body: "Holiday pay, and the sick days the employer pays for, are calculated from average pay.",
          },
          {
            title: "Prepares the filings",
            body: "It prepares the monthly Sodra reports and the income tax return for the VMI, and the notices for joiners and leavers.",
          },
          {
            title: "Hands it over for checking",
            body: "It hands me the payslips and filings with a list of what changed since last month. I check them and send them back to you.",
          },
        ],
        checks: [
          "The timesheets against the holiday, sick leave and joiner data",
          "Pay, income tax and Sodra contributions against the current rates and the contract terms",
          "Holiday pay against the right average pay",
          "The filings’ totals against the payslips",
        ],
        stops: [
          "Something in a contract or a timesheet is unclear: the agent asks you",
          "A change your rules do not cover: a new bonus, a deduction or a contract amendment",
          "A deduction ordered by a bailiff, or another unusual case",
        ],
        signatory:
          "Your manager or another person responsible, who approves the payroll and submits the filings to Sodra and the VMI.",
        example: {
          title: "November payroll",
          done: [
            "Timesheets built for every employee",
            "Pay, income tax and Sodra contributions calculated",
            "Holiday pay calculated for two employees",
            "Sodra reports and the VMI income tax return prepared",
          ],
          waiting: [
            "Overtime on a timesheet with no manager’s approval: pay it?",
            "A new employee’s contract does not state the bonus",
          ],
        },
      },
    }),
  },
  {
    work: workNamed("Order administration"),
    record: twinPages({
      lt: {
        path: "/uzsakymu-administravimas",
        title: "Užsakymų administravimas su AI",
        name: "Užsakymų administravimas",
        description:
          "Užsakymai suvesti į jūsų sistemą, patvirtinti klientams, lydimieji dokumentai sutvarkyti. Darbą atlieka AI agentas, kiekvieną rezultatą tikrina žmogus.",
        date: "2026-12-13",
      },
      en: {
        path: "/en/order-administration",
        title: "Order administration, done with AI",
        name: "Order administration",
        description:
          "Orders entered into your system, confirmed to customers, and the accompanying documents handled. An AI agent does it and a person checks every result.",
        date: "2026-12-13",
      },
    }),
    copy: localized<WorkPageCopy>({
      lt: {
        heading: "Užsakymai suvesti, patvirtinti ir sutvarkyti.",
        lede: "AI agentas suveda užsakymus į jūsų sistemą, patvirtina juos klientams ir sutvarko lydimuosius dokumentus. Kiekvieną rezultatą patikrinu aš, o dėl nestandartinių užsakymų sprendžia jūsų vadybininkai.",
        send: [
          "Užsakymus taip, kaip juos gaunate: el. laiškais, PDF failais ar skaičiuoklėmis",
          "Kainoraščius ir klientų sąlygas",
          "Patvirtinimo laiško ir dokumentų šablonus, jei juos turite",
          "Prieigą prie sistemos, kurią jau naudojate",
        ],
        steps: [
          {
            title: "Nuskaito užsakymą",
            body: "Agentas iš užsakymo nuskaito kliento duomenis, prekes ar paslaugas, kiekius, kainas, pristatymo adresą ir datą.",
          },
          {
            title: "Sutikrina",
            body: "Palygina kainas su kainoraščiu ir kliento sąlygomis, patikrina prekių likučius ir pažymi, kas nesutampa.",
          },
          {
            title: "Suveda į sistemą",
            body: "Užsakymą, kuriame neatitikimų nėra, suveda į jūsų sistemą.",
          },
          {
            title: "Parengia patvirtinimą",
            body: "Pagal jūsų šabloną parengia patvirtinimą klientui su kiekiais, kainomis ir pristatymo data.",
          },
          {
            title: "Sutvarko dokumentus",
            body: "Parengia lydimuosius dokumentus (sąskaitą faktūrą, važtaraštį, prireikus ir CMR važtaraštį) ir susieja juos su užsakymu.",
          },
          {
            title: "Perduoda patikrinti",
            body: "Užsakymus ir dokumentus perduoda man kartu su neatitikimų sąrašu. Juos patikrinu, ir tik tada patvirtinimai išsiunčiami klientams.",
          },
        ],
        checks: [
          "Ar užsakymas suvestas taip, kaip klientas užsakė: prekės, kiekiai, adresas",
          "Ar kainos ir sąlygos atitinka kainoraštį ir sutartį su klientu",
          "Ar patvirtinimas ir dokumentai sutampa su užsakymu",
        ],
        stops: [
          "Kaina ar sąlygos skiriasi nuo kainoraščio ar sutarties",
          "Prekių neužtenka arba klientas prašo pristatymo datos, kurios negalite užtikrinti",
          "Naujas klientas arba neįprastas užsakymas",
        ],
        signatory: null,
        example: {
          title: "Dienos užsakymai",
          done: [
            "Gauti užsakymai suvesti į sistemą",
            "Patvirtinimai klientams parengti",
            "Sąskaitos ir važtaraščiai parengti ir susieti su užsakymais",
          ],
          waiting: [
            "Klientas užsakė pagal praėjusių metų kainą: taikyti ją ar dabartinę?",
            "Vienos prekės sandėlyje trūksta: pristatyti dalį ar nukelti datą?",
          ],
        },
      },
      en: {
        heading: "Orders entered, confirmed and filed.",
        lede: "An AI agent enters orders into your system, confirms them to customers and handles the accompanying documents. I check every result, and your sales team decides on anything out of the ordinary.",
        send: [
          "Orders as you receive them: emails, PDFs, spreadsheets",
          "Your price lists and customer terms",
          "Your confirmation and document templates, if you have them",
          "Access to the system you already use",
        ],
        steps: [
          {
            title: "Reads the order",
            body: "The agent reads the customer, the goods or services, quantities, prices, the delivery address and the date.",
          },
          {
            title: "Checks it",
            body: "It checks prices against your price list and the customer’s terms, checks the stock, and flags whatever does not agree.",
          },
          {
            title: "Enters it in your system",
            body: "An order that agrees is entered in your system.",
          },
          {
            title: "Drafts the confirmation",
            body: "From your template it drafts the confirmation to the customer, with quantities, prices and the delivery date.",
          },
          {
            title: "Prepares the documents",
            body: "It prepares the accompanying documents (the invoice, the delivery note and, where needed, the CMR) and links them to the order.",
          },
          {
            title: "Hands it over for checking",
            body: "It hands me the orders and documents with a list of mismatches. I check them, and only then do the confirmations go to customers.",
          },
        ],
        checks: [
          "The order entered as the customer placed it: items, quantities, address",
          "Prices and terms against the price list and the customer’s contract",
          "The confirmation and documents against the order",
        ],
        stops: [
          "A price or term differs from the price list or the contract",
          "Stock is short, or the customer asks for a delivery date you cannot promise",
          "A new customer, or an unusual order",
        ],
        signatory: null,
        example: {
          title: "Today’s orders",
          done: [
            "Incoming orders entered in the system",
            "Confirmations to customers drafted",
            "Invoices and delivery notes prepared and linked to the orders",
          ],
          waiting: [
            "A customer ordered at last year’s price: apply it, or today’s?",
            "One item is short in stock: part delivery, or a later date?",
          ],
        },
      },
    }),
  },
  {
    work: workNamed("Financial reporting"),
    record: twinPages({
      lt: {
        path: "/finansines-ataskaitos",
        title: "Finansinių ataskaitų rengimas su AI",
        name: "Finansinės ataskaitos",
        description:
          "Mėnesio pabaigos ataskaitų rinkinys, nuokrypių analizė ir duomenys konsolidavimui. Parengia AI agentas, tikrina žmogus, o pasirašo jūsų finansų vadovas.",
        date: "2026-12-13",
      },
      en: {
        path: "/en/financial-reporting",
        title: "Financial reporting, done with AI",
        name: "Financial reporting",
        description:
          "The month-end reporting pack, the variance analysis and the consolidation prep. An AI agent builds it, a person checks it, and your finance lead signs off.",
        date: "2026-12-13",
      },
    }),
    copy: localized<WorkPageCopy>({
      lt: {
        heading: "Mėnesio ataskaitos parengtos ir paaiškintos.",
        lede: "AI agentas parengia mėnesio pabaigos ataskaitų rinkinį, nuokrypių analizę ir duomenis konsolidavimui. Kiekvieną rezultatą patikrinu aš, o ataskaitas pasirašo jūsų finansų vadovas.",
        send: [
          "Prieigą prie apskaitos sistemos arba mėnesio didžiąją knygą ir bandomąjį balansą",
          "Biudžetą ar prognozę, su kuria lyginama",
          "Ataskaitų rinkinio formą, kurią naudojate dabar arba kurią nori matyti vadovybė",
          "Grupės įmonių sąrašą ir jų tarpusavio sandorius, jei rengiate konsoliduotąsias ataskaitas",
        ],
        steps: [
          {
            title: "Surenka duomenis",
            body: "Agentas paima mėnesio apskaitos duomenis ir patikrina, ar laikotarpis uždarytas ir ar bandomasis balansas subalansuotas.",
          },
          {
            title: "Parengia ataskaitų rinkinį",
            body: "Užpildo jūsų formą: pelno (nuostolių) ataskaitą, balansą, pinigų srautų ataskaitą ir rodiklius, kuriuos stebi vadovybė.",
          },
          {
            title: "Išanalizuoja nuokrypius",
            body: "Palygina rezultatus su biudžetu ir praėjusiu laikotarpiu ir kiekvieną reikšmingą nuokrypį paaiškina įrašais, kurie jį lėmė.",
          },
          {
            title: "Parengia duomenis konsolidavimui",
            body: "Suderina grupės įmonių tarpusavio likučius ir sandorius, susieja jų sąskaitų planus, kad duomenis būtų galima konsoliduoti.",
          },
          {
            title: "Perduoda patikrinti",
            body: "Rinkinį perduoda man kartu su neaiškių vietų sąrašu. Patikrinu ir grąžinu jums.",
          },
        ],
        checks: [
          "Ar ataskaitų skaičiai sutampa su apskaitos duomenimis",
          "Ar kiekvienas nuokrypio paaiškinimas pagrįstas konkrečiais įrašais",
          "Ar grupės įmonių tarpusavio likučiai sutampa abiejose pusėse",
        ],
        stops: [
          "Nuokrypio negalima paaiškinti įrašais: reikia žinoti, kas nutiko versle",
          "Reikia profesinio vertinimo: atidėjinių, sukauptų sąnaudų ar vertės sumažėjimo",
          "Tarpusavio likučiai nesutampa ir neaišku, kuri pusė teisi",
        ],
        signatory:
          "Jūsų finansų vadovas ar kontrolierius: jis patvirtina ataskaitas, prieš jas pateikiant vadovybei ar akcininkams.",
        example: {
          title: "Lapkričio ataskaitų rinkinys",
          done: [
            "Pelno (nuostolių) ataskaita, balansas ir pinigų srautų ataskaita parengti",
            "Nuokrypiai nuo biudžeto paaiškinti įrašais",
            "Grupės tarpusavio likučiai suderinti",
          ],
          waiting: [
            "Rinkodaros išlaidos gerokai viršija biudžetą: vienkartinė kampanija ar nauja kryptis?",
            "Metinės premijos sąnaudas kaupti lapkritį ar gruodį?",
          ],
        },
      },
      en: {
        heading: "The month-end pack, built and explained.",
        lede: "An AI agent builds the month-end reporting pack, the variance analysis and the consolidation prep. I check every result, and your finance lead signs off the reports.",
        send: [
          "Access to the accounting system, or the month’s general ledger and trial balance",
          "The budget or forecast it is compared with",
          "The reporting pack you use today, or the one management wants to see",
          "The list of group companies and their intercompany dealings, if you consolidate",
        ],
        steps: [
          {
            title: "Gathers the figures",
            body: "The agent takes the month’s accounting data and checks that the period is closed and the trial balance balances.",
          },
          {
            title: "Builds the pack",
            body: "It fills your template: the profit and loss account, the balance sheet, cash flow and the figures management watches.",
          },
          {
            title: "Analyses the variances",
            body: "It compares the results with the budget and the prior period, and explains each material variance from the entries behind it.",
          },
          {
            title: "Prepares the consolidation",
            body: "It reconciles intercompany balances and transactions and maps the group companies’ charts of accounts, so the figures can be consolidated.",
          },
          {
            title: "Hands it over for checking",
            body: "It hands me the pack with a list of what is unclear. I check it and send it back to you.",
          },
        ],
        checks: [
          "The pack’s figures against the ledger",
          "Every variance explanation backed by the entries behind it",
          "Intercompany balances agreeing on both sides",
        ],
        stops: [
          "A variance the entries cannot explain: someone has to say what happened in the business",
          "A judgement is needed: provisions, accruals or impairment",
          "Intercompany balances disagree, and it is not clear which side is right",
        ],
        signatory:
          "Your finance lead or controller, who signs off the reports before they reach management or shareholders.",
        example: {
          title: "November reporting pack",
          done: [
            "Profit and loss, balance sheet and cash flow built",
            "Variances against budget explained from the entries",
            "Intercompany balances reconciled",
          ],
          waiting: [
            "Marketing spend is well over budget: a one-off campaign, or a new direction?",
            "Accrue the annual bonus in November, or in December?",
          ],
        },
      },
    }),
  },
  {
    work: workNamed("KYC/AML checks"),
    record: twinPages({
      lt: {
        path: "/kyc-aml-patikros",
        title: "KYC ir AML patikros su AI",
        name: "KYC ir AML patikros",
        description:
          "Pirminė KYC bylų peržiūra, sankcijų ir PEP patikros, operacijų įspėjimų peržiūra. Kiekvieną rezultatą tikrina žmogus, o sprendžia jūsų atitikties pareigūnas.",
        date: "2026-12-13",
      },
      en: {
        path: "/en/kyc-aml-checks",
        title: "KYC and AML checks, done with AI",
        name: "KYC/AML checks",
        description:
          "First-pass KYC file review, sanctions and PEP screening, and transaction alert review. A person checks every result; your compliance officer decides.",
        date: "2026-12-13",
      },
    }),
    copy: localized<WorkPageCopy>({
      lt: {
        heading: "KYC bylos peržiūrėtos, galutinis sprendimas lieka jums.",
        lede: "AI agentas atlieka pirminę KYC bylų peržiūrą, tikrina klientus pagal sankcijų ir PEP sąrašus ir peržiūri operacijų stebėsenos įspėjimus. Kiekvieną rezultatą patikrinu aš, o galutinį sprendimą priima jūsų atitikties pareigūnas.",
        send: [
          "Klientų bylas: dokumentus, anketas, registrų išrašus",
          "Jūsų KYC ir AML politiką bei rizikos vertinimo taisykles",
          "Operacijų stebėsenos įspėjimus",
          "Prieigą prie sistemos, kurią jau naudojate",
        ],
        steps: [
          {
            title: "Patikrina bylos išsamumą",
            body: "Agentas patikrina, ar byloje yra visi jūsų politikos reikalaujami dokumentai ir ar jie galioja.",
          },
          {
            title: "Sutikrina duomenis",
            body: "Palygina asmens ir įmonės duomenis dokumentuose, anketoje ir registruose bei nustato naudos gavėjus.",
          },
          {
            title: "Tikrina sankcijų ir PEP sąrašus",
            body: "Patikrina klientą ir naudos gavėjus pagal ES ir JT sankcijų sąrašus, kitus jūsų politikoje nurodytus sąrašus ir PEP duomenis.",
          },
          {
            title: "Peržiūri įspėjimus",
            body: "Kiekvienam operacijų įspėjimui surenka reikiamą informaciją: kliento profilį, ankstesnes operacijas ir priežastį, dėl kurios įspėjimas atsirado.",
          },
          {
            title: "Parengia išvadą",
            body: "Kiekvienai bylai ar įspėjimui parengia trumpą išvadą su rizikos įvertinimu ir rekomendacija pagal jūsų taisykles.",
          },
          {
            title: "Perduoda patikrinti",
            body: "Išvadas perduoda man. Patikrinu jas ir perduodu jūsų atitikties pareigūnui.",
          },
        ],
        checks: [
          "Ar byloje nieko netrūksta ir ar dokumentai galioja",
          "Ar sankcijų ar PEP sutapimas tikras, ar tik panašus vardas",
          "Ar išvada pagrįsta byla ir atitinka jūsų politiką",
        ],
        stops: [
          "Kiekvienas sprendimas priimti klientą, jį atmesti ar nutraukti su juo dalykinius santykius",
          "Tikras ar galimas sankcijų ar PEP sutapimas",
          "Įtartina operacija: ar pranešti FNTT, sprendžia jūsų atitikties pareigūnas",
        ],
        signatory:
          "Jūsų atitikties pareigūnas. Galutinis sprendimas dėl kiekvieno kliento ir kiekvieno įspėjimo lieka jam.",
        example: {
          title: "Savaitės KYC peržiūra",
          done: [
            "Naujų klientų bylos patikrintos pagal jūsų politiką",
            "Klientai ir naudos gavėjai patikrinti pagal sankcijų ir PEP sąrašus",
            "Operacijų įspėjimai peržiūrėti, kiekvienam parengta išvada",
          ],
          waiting: [
            "Naudos gavėjo vardas panašus į PEP sąraše esančio asmens vardą: reikia jūsų sprendimo",
            "Byloje trūksta adresą patvirtinančio dokumento: paprašyti kliento ar atsisakyti?",
          ],
        },
      },
      en: {
        heading: "KYC files reviewed first; the final call is yours.",
        lede: "An AI agent does the first review of KYC files, screens customers against sanctions and PEP lists, and reviews transaction alerts. I check every result, and your compliance officer makes the final decision.",
        send: [
          "The customer files: documents, questionnaires, register extracts",
          "Your KYC and AML policy and risk-scoring rules",
          "The transaction monitoring alerts",
          "Access to the system you already use",
        ],
        steps: [
          {
            title: "Checks the file is complete",
            body: "The agent checks that the file holds every document your policy asks for, and that each is still valid.",
          },
          {
            title: "Cross-checks the data",
            body: "It checks the person’s and the company’s details across the documents, the questionnaire and the registers, and identifies the beneficial owners.",
          },
          {
            title: "Screens sanctions and PEP lists",
            body: "It screens the customer and the beneficial owners against the EU and UN sanctions lists, any other list your policy names, and PEP data.",
          },
          {
            title: "Reviews the alerts",
            body: "For each transaction alert it gathers the context: the customer profile, past transactions and the reason the alert fired.",
          },
          {
            title: "Drafts a finding",
            body: "For each file or alert it drafts a short finding with a risk score and a recommendation under your rules.",
          },
          {
            title: "Hands it over for checking",
            body: "It hands me the findings. I check them and pass them to your compliance officer.",
          },
        ],
        checks: [
          "Nothing missing from the file, and every document valid",
          "Whether a sanctions or PEP hit is a real match or only a similar name",
          "Every finding backed by the file and in line with your policy",
        ],
        stops: [
          "Every decision to take on a customer, turn one away or end the relationship",
          "A real or possible sanctions or PEP match",
          "A suspicious transaction: whether to report it to the FNTT is your compliance officer’s call",
        ],
        signatory:
          "Your compliance officer. The final decision on every customer and every alert stays with them.",
        example: {
          title: "This week’s KYC review",
          done: [
            "New customer files checked against your policy",
            "Customers and beneficial owners screened against sanctions and PEP lists",
            "Transaction alerts reviewed, with a finding drafted for each",
          ],
          waiting: [
            "A beneficial owner’s name resembles a person on a PEP list: needs your decision",
            "A file lacks proof of address: ask the customer, or decline?",
          ],
        },
      },
    }),
  },
];

/* The records of the work pages, one pair per kind of work that has a page,
 * in the order of `work`. `indexablePages`, the sitemap, the footer and the
 * suite walk it. */
export const workPages: Localized<PageRecord>[] = workPageList.map((page) => page.record);

/* The page of a kind of work, or `undefined` for one listed without a page.
 * The home page's list of work links through this. */
export function workPageOf(item: Work): Localized<PageRecord> | undefined {
  return workPageList.find((page) => page.work === item)?.record;
}

/* The subject of the trial mail from a work page: the trial, then the work,
 * so the founder's first line says which work the reader wants and the
 * click is counted under it. */
export function workTrialSubject(locale: Locale, item: Work): string {
  return `${trial[locale].subject}: ${item.name[locale]}`;
}

/* The work page at this path, in either language. A route file names its
 * own path, so a path with no record fails the build. */
export function workPageAt(path: string): WorkPage {
  const found = workPageList.find((page) => page.record.lt.path === path || page.record.en.path === path);
  if (!found) throw new Error(`No work page is at ${path}.`);
  return found;
}

/* The id of the home page's list of work, which a work page links back to. */
export const workListId = "work";
