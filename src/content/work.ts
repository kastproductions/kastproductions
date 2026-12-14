import { type Locale, type Localized, localized } from "./locale";
import { type PageRecord, twinPages } from "./records";
import { trial } from "./site";
import {
  bookkeepingDocument,
  customerQueueDocument,
  kycNoteDocument,
  onboardingDocument,
  orderConfirmationDocument,
  tenderChecklistDocument,
  type WorkDocument,
} from "./work-documents";

/* ---------------------------------------------------------------------------
 * The sectors
 *
 * Where the work exists (ADR-0012), never a list of clients: there is no
 * client of this offer yet (PRODUCT.md). The home page prints all six, and
 * each function names the two or three where its work is most common.
 * ------------------------------------------------------------------------- */
export type Sector = Localized<string>;

export const sectors = {
  logistics: localized({ lt: "Logistika ir transportas", en: "Logistics and transport" }),
  trade: localized({ lt: "Didmeninė ir elektroninė prekyba", en: "Wholesale and e-commerce" }),
  manufacturing: localized({ lt: "Gamyba", en: "Manufacturing" }),
  financial: localized({ lt: "Finansinės paslaugos ir fintech", en: "Financial services and fintech" }),
  insurance: localized({ lt: "Draudimas", en: "Insurance" }),
  professional: localized({ lt: "Profesinės paslaugos", en: "Professional services" }),
} satisfies Record<string, Sector>;

export const sectorList: Sector[] = Object.values(sectors);

/* ---------------------------------------------------------------------------
 * The functions
 *
 * The site names the work by function (CONTEXT.md, "Function"): six groups
 * of repetitive work a company pays people to do today, each in any sector.
 * Every function has a page of its own in each language, and the roles the
 * lead pipeline finds (`scripts/emails.py`), such as customs declarations,
 * credit control, claims intake or public procurement, are examples inside
 * the function that covers them rather than a list of their own.
 * ------------------------------------------------------------------------- */
/* The binder a function is filed in on the site's shelf (ADR-0013): each
 * function has its own binder colour, and the component layer maps the key
 * to it. */
export type Binder = "orders" | "requests" | "sales" | "finance" | "people" | "compliance";

export type WorkFunction = {
  /* Which binder on the shelf holds this function. */
  binder: Binder;
  /* The function, as a reader names the team that does it. */
  name: Localized<string>;
  /* What the agent does, in one line that follows the name. */
  summary: Localized<string>;
  /* Where this work is most common, from `sectors`. */
  sectors: Sector[];
};

/* ---------------------------------------------------------------------------
 * The function pages
 *
 * One component draws every function page (`src/components/pages/work-page.tsx`),
 * so their words live here, on the function they describe, rather than in a
 * route file (ADR-0004).
 *
 * The facts are the outreach's (`scripts/emails.py` and the role notes in
 * `scripts/classify.py` of the lead pipeline): what the agent does, and who
 * keeps the sign-off. The agent works in the systems the client already
 * uses, so no page names a product. Every document is made up, and the page
 * labels it as an example.
 * ------------------------------------------------------------------------- */
export type WorkPageCopy = {
  /* The page's h1 and the paragraph under it. */
  heading: string;
  lede: string;
  /* What the client sends, one item a line, with the forms it usually
   * comes in, printed as a plain tag beside it. */
  send: { item: string; format: string }[];
  /* What the agent does, in the order it does it. */
  steps: { title: string; body: string }[];
  /* What the checker checks before anything goes back. */
  checks: string[];
  /* Where the agent stops and waits for a person. */
  stops: string[];
  /* Who at the client keeps the sign-off or the decision the law or their
   * own rules put on a person (CONTEXT.md, "Signatory"): what they do, who
   * they are, and one sentence. */
  signatory: { act: string; who: string; text: string };
  /* The page's made-up document of this work, from `work-documents.ts`. */
  document: WorkDocument;
};

export type WorkPage = {
  workFunction: WorkFunction;
  record: Localized<PageRecord>;
  copy: Localized<WorkPageCopy>;
};

export const workPageList: WorkPage[] = [
  {
    workFunction: {
      binder: "orders",
      name: localized({ lt: "Užsakymai ir logistika", en: "Orders and logistics" }),
      summary: localized({
        lt: "suveda užsakymus iš laiškų ir PDF failų į jūsų sistemą, parengia patvirtinimus, CMR važtaraščius ir kitus siuntos dokumentus, seka krovinius ir parengia muitinės deklaracijas",
        en: "enters orders from emails and PDFs into your system, drafts the confirmations, CMRs and other shipping documents, tracks loads and prepares customs declarations",
      }),
      sectors: [sectors.logistics, sectors.trade, sectors.manufacturing],
    },
    record: twinPages({
      lt: {
        path: "/uzsakymai-ir-logistika",
        title: "Užsakymų ir siuntų administravimas su AI",
        name: "Užsakymai ir logistika",
        description:
          "Užsakymai iš laiškų ir PDF failų suvesti į jūsų sistemą, patvirtinimai, CMR ir muitinės deklaracijos parengti. Atlieka AI agentas, tikrina žmogus.",
        date: "2026-12-14",
      },
      en: {
        path: "/en/orders-and-logistics",
        title: "Orders and logistics, done with AI",
        name: "Orders and logistics",
        description:
          "Orders from emails and PDFs entered into your system; confirmations, CMRs and customs declarations prepared. An AI agent does it, a person checks it.",
        date: "2026-12-14",
      },
    }),
    copy: localized<WorkPageCopy>({
      lt: {
        heading: "Užsakymai suvesti, siuntos dokumentai parengti.",
        lede: "AI agentas suveda užsakymus iš laiškų ir PDF failų į jūsų sistemą, parengia patvirtinimus klientams, CMR važtaraščius ir kitus siuntos dokumentus, seka krovinius ir parengia muitinės deklaracijas. Kiekvieną rezultatą patikriname mes, o dėl nestandartinių užsakymų sprendžia jūsų vadybininkai.",
        send: [
          { item: "Užsakymus taip, kaip juos gaunate: el. laiškais, PDF failais ar skaičiuoklėmis", format: "El. laiškas, PDF, XLSX" },
          { item: "Kainoraščius ir klientų sąlygas", format: "XLSX, PDF" },
          { item: "Siuntų duomenis: pakavimo lapus, vežėjų patvirtinimus, krovinių sekimo nuorodas", format: "PDF, XLSX, el. laiškas" },
          { item: "Prieigą prie sistemos, kurią jau naudojate", format: "Prieiga" },
        ],
        steps: [
          {
            title: "Nuskaito užsakymą",
            body: "Agentas iš laiško, PDF failo ar skaičiuoklės išrenka kliento duomenis, prekes, kiekius, kainas, pristatymo adresą ir datą.",
          },
          {
            title: "Sutikrina",
            body: "Palygina kainas su kainoraščiu ir kliento sąlygomis, patikrina prekių likučius ir pažymi, kas nesutampa.",
          },
          {
            title: "Suveda ir parengia patvirtinimą",
            body: "Užsakymą be neatitikimų suveda į jūsų sistemą ir pagal jūsų šabloną parengia patvirtinimą klientui.",
          },
          {
            title: "Parengia siuntos dokumentus",
            body: "Parengia sąskaitą faktūrą, važtaraštį ir CMR važtaraštį. Jei siunta keliauja už ES ribų, pagal sąskaitą faktūrą ir pakavimo lapą parengia ir muitinės deklaraciją.",
          },
          {
            title: "Seka krovinius",
            body: "Stebi, kur yra krovinys, ir parengia pranešimą klientui, jei pristatymas vėluoja.",
          },
          {
            title: "Perduoda patikrinti",
            body: "Užsakymus ir dokumentus kartu su neatitikimų sąrašu perduoda mums. Patvirtinimai ir pranešimai klientams išeina tik tada, kai juos patikriname.",
          },
        ],
        checks: [
          "Ar užsakymas suvestas taip, kaip klientas užsakė: prekės, kiekiai, adresas",
          "Ar kainos ir sąlygos atitinka kainoraštį ir sutartį su klientu",
          "Ar sąskaita faktūra, važtaraštis ir CMR važtaraštis sutampa su užsakymu ir tarpusavyje",
          "Ar muitinės deklaracijos prekių kodai, kiekiai ir vertės sutampa su sąskaita faktūra ir pakavimo lapu",
        ],
        stops: [
          "Kaina ar sąlygos skiriasi nuo kainoraščio ar sutarties",
          "Prekių neužtenka arba klientas prašo pristatymo datos, kurios negalite pažadėti",
          "Naujas klientas, neįprastas užsakymas ar prekė, kurios muitinės kodas neaiškus",
        ],
        signatory: {
          act: "Pateikia deklaraciją",
          who: "Jūsų muitinės tarpininkas ar atsakingas darbuotojas",
          text: "Patvirtina muitinės deklaraciją ir ją pateikia. Agentas pats nieko nepateikia.",
        },
        document: orderConfirmationDocument.lt,
      },
      en: {
        heading: "Orders entered, shipping documents ready.",
        lede: "An AI agent enters orders from emails and PDFs into your system, drafts the confirmations to customers, the CMR and other shipping documents, tracks loads and prepares customs declarations. We check every result, and your sales team decides on anything out of the ordinary.",
        send: [
          { item: "Orders as you receive them: emails, PDFs, spreadsheets", format: "Email, PDF, XLSX" },
          { item: "Your price lists and customer terms", format: "XLSX, PDF" },
          { item: "Shipping data: packing lists, carrier confirmations, tracking links", format: "PDF, XLSX, email" },
          { item: "Access to the system you already use", format: "Access" },
        ],
        steps: [
          {
            title: "Reads the order",
            body: "From the email, PDF or spreadsheet the agent reads the customer, the goods, quantities, prices, the delivery address and the date.",
          },
          {
            title: "Checks it",
            body: "It checks prices against your price list and the customer’s terms, checks the stock, and flags whatever does not agree.",
          },
          {
            title: "Enters it and drafts the confirmation",
            body: "An order that agrees is entered in your system, and the agent drafts the confirmation to the customer from your template.",
          },
          {
            title: "Prepares the shipping documents",
            body: "It prepares the invoice, the delivery note and the CMR. For a shipment leaving the EU it also prepares the customs declaration from the invoice and the packing list.",
          },
          {
            title: "Tracks the load",
            body: "It tracks the load and drafts a note to the customer when a delivery runs late.",
          },
          {
            title: "Hands it over for checking",
            body: "It hands us the orders and documents with a list of mismatches. Confirmations and notes go to customers only after we have checked them.",
          },
        ],
        checks: [
          "The order entered as the customer placed it: items, quantities, address",
          "Prices and terms against the price list and the customer’s contract",
          "The invoice, delivery note and CMR against the order and each other",
          "The customs declaration’s commodity codes, quantities and values against the invoice and packing list",
        ],
        stops: [
          "A price or term differs from the price list or the contract",
          "Stock is short, or the customer asks for a delivery date you cannot promise",
          "A new customer, an unusual order, or goods whose customs code is unclear",
        ],
        signatory: {
          act: "Submits the declaration",
          who: "Your customs broker or the person responsible",
          text: "Approves the customs declaration and submits it. The agent submits nothing itself.",
        },
        document: orderConfirmationDocument.en,
      },
    }),
  },
  {
    workFunction: {
      binder: "requests",
      name: localized({ lt: "Klientų užklausos", en: "Customer requests" }),
      summary: localized({
        lt: "surūšiuoja laiškus bendroje pašto dėžutėje, pagal jūsų žinių bazę parengia atsakymus, tvarko grąžinimus ir skundus pagal jūsų taisykles ir atnaujina CRM",
        en: "sorts the shared inbox, drafts replies from your knowledge base, handles returns and complaints by your rules and updates the CRM",
      }),
      sectors: [sectors.trade, sectors.insurance, sectors.financial],
    },
    record: twinPages({
      lt: {
        path: "/klientu-uzklausos",
        title: "Klientų užklausų tvarkymas su AI",
        name: "Klientų užklausos",
        description:
          "Bendra pašto dėžutė surūšiuota, atsakymai pagal jūsų žinių bazę parengti, grąžinimai ir skundai sutvarkyti, CRM atnaujinta. Kiekvieną atsakymą tikrina žmogus.",
        date: "2026-12-14",
      },
      en: {
        path: "/en/customer-requests",
        title: "Customer requests, handled with AI",
        name: "Customer requests",
        description:
          "The shared inbox sorted, replies drafted from your knowledge base, returns and complaints handled and the CRM updated. A person checks every reply.",
        date: "2026-12-14",
      },
    }),
    copy: localized<WorkPageCopy>({
      lt: {
        heading: "Klientų laiškai surūšiuoti, atsakymai parengti.",
        lede: "AI agentas surūšiuoja laiškus bendroje pašto dėžutėje, pagal jūsų žinių bazę parengia atsakymus į įprastus klausimus, tvarko grąžinimus ir skundus pagal jūsų taisykles ir atnaujina CRM. Kiekvieną atsakymą patikriname mes, o sudėtingus atvejus sprendžia jūsų komanda.",
        send: [
          { item: "Prieigą prie bendros pašto dėžutės ar užklausų sistemos", format: "El. paštas, užklausų sistema" },
          { item: "Žinių bazę: DUK, prekių ar paslaugų aprašymus, pavyzdinius ankstesnius atsakymus", format: "PDF, DOCX, nuorodos" },
          { item: "Grąžinimų, skundų ir kompensacijų taisykles", format: "PDF, DOCX" },
          { item: "Prieigą prie CRM ar užsakymų sistemos, kad agentas matytų kliento istoriją", format: "Prieiga" },
        ],
        steps: [
          {
            title: "Surūšiuoja laiškus",
            body: "Agentas perskaito kiekvieną naują laišką ir priskiria jį kategorijai: užsakymo būsena, grąžinimas, skundas, sąskaita ar kitas klausimas.",
          },
          {
            title: "Suranda kliento istoriją",
            body: "CRM ar užsakymų sistemoje suranda klientą, jo užsakymus ir ankstesnį susirašinėjimą.",
          },
          {
            title: "Parengia atsakymą",
            body: "Į įprastą klausimą atsakymą parengia pagal jūsų žinių bazę, laikydamasis jūsų stiliaus. Jei žinių bazėje atsakymo nėra, laišką palieka jums.",
          },
          {
            title: "Tvarko grąžinimus ir skundus",
            body: "Patikrina, ar prašymas atitinka jūsų taisykles, ir parengia sprendimo bei atsakymo projektą. Prašymą, kurio jūsų taisyklės nenumato, perduoda jums.",
          },
          {
            title: "Atnaujina CRM",
            body: "Įrašo, ko klientas klausė ir kas jam atsakyta, ir pažymi, kas laukia tolesnių veiksmų.",
          },
          {
            title: "Perduoda patikrinti",
            body: "Atsakymus perduoda mums. Klientams jie išeina tik tada, kai juos patikriname.",
          },
        ],
        checks: [
          "Ar laiškas priskirtas tinkamai kategorijai",
          "Ar atsakymas remiasi jūsų žinių baze ir taisyklėmis, o ne spėjimu",
          "Ar grąžinimas arba kompensacija atitinka jūsų taisykles",
          "Ar CRM įrašas sutampa su tuo, kas klientui atsakyta",
        ],
        stops: [
          "Klientas grasina, mini teisininką ar kreipiasi į priežiūros instituciją",
          "Prašymas neatitinka jūsų taisyklių: grąžinimas po termino, kompensacija, viršijanti nustatytą ribą",
          "Žinių bazėje nėra atsakymo į klausimą",
        ],
        signatory: {
          act: "Sprendžia dėl išimčių",
          who: "Jūsų klientų aptarnavimo vadovas",
          text: "Sprendžia dėl kompensacijų, viršijančių ribą, ir skundų, kurių jūsų taisyklės nenumato.",
        },
        document: customerQueueDocument.lt,
      },
      en: {
        heading: "Customer emails sorted, replies drafted.",
        lede: "An AI agent sorts the shared inbox, drafts replies to routine questions from your knowledge base, handles returns and complaints by your rules and updates the CRM. We check every reply, and your team decides the difficult cases.",
        send: [
          { item: "Access to the shared inbox or the ticketing system", format: "Email, ticketing system" },
          { item: "Your knowledge base: FAQs, product or service descriptions, good past replies", format: "PDF, DOCX, links" },
          { item: "Your rules for returns, complaints and refunds", format: "PDF, DOCX" },
          { item: "Access to the CRM or order system, so the agent sees the customer’s history", format: "Access" },
        ],
        steps: [
          {
            title: "Sorts the inbox",
            body: "The agent reads every new email and files it under a category: order status, return, complaint, billing or something else.",
          },
          {
            title: "Finds the customer’s history",
            body: "In the CRM or order system it finds the customer, their orders and the earlier correspondence.",
          },
          {
            title: "Drafts the reply",
            body: "For a routine question it drafts the reply from your knowledge base, in your tone. Where the knowledge base has no answer, it leaves the email for you.",
          },
          {
            title: "Handles returns and complaints",
            body: "It checks the request against your rules and drafts the decision and the reply. A request your rules do not cover goes to you.",
          },
          {
            title: "Updates the CRM",
            body: "It records what the customer asked and what they were told, and marks what waits for a next step.",
          },
          {
            title: "Hands it over for checking",
            body: "It hands us the replies. They go to customers only after we have checked them.",
          },
        ],
        checks: [
          "The email filed under the right category",
          "The reply rests on your knowledge base and rules, not on a guess",
          "A return or refund within your rules",
          "The CRM record agrees with what was said",
        ],
        stops: [
          "A customer threatens, mentions a lawyer or goes to a regulator",
          "A request falls outside your rules: a late return, a refund above your limit",
          "The knowledge base has no answer to the question",
        ],
        signatory: {
          act: "Decides the exceptions",
          who: "Your head of customer service",
          text: "Decides refunds above the limit and complaints your rules do not cover.",
        },
        document: customerQueueDocument.en,
      },
    }),
  },
  {
    workFunction: {
      binder: "sales",
      name: localized({ lt: "Pardavimų administravimas", en: "Sales administration" }),
      summary: localized({
        lt: "parengia komercinius pasiūlymus pagal kainoraščius, tvarko CRM, peržiūri pirkimo dokumentus, sutikrina reikalavimus ir parengia pasiūlymus konkursams",
        en: "prepares quotes from your price lists, keeps the CRM in order, reviews tender documents, checks the requirements and prepares submissions",
      }),
      sectors: [sectors.manufacturing, sectors.trade, sectors.professional],
    },
    record: twinPages({
      lt: {
        path: "/pardavimu-administravimas",
        title: "Pardavimų administravimas su AI",
        name: "Pardavimų administravimas",
        description:
          "Komerciniai pasiūlymai pagal kainoraščius, tvarkinga CRM, pirkimų reikalavimai sutikrinti, pasiūlymai konkursams parengti. Atlieka AI agentas, tikrina žmogus.",
        date: "2026-12-14",
      },
      en: {
        path: "/en/sales-administration",
        title: "Sales administration, done with AI",
        name: "Sales administration",
        description:
          "Quotes from your price lists, a CRM in order, tender requirements checked and submissions prepared. An AI agent does it, a person checks every result.",
        date: "2026-12-14",
      },
    }),
    copy: localized<WorkPageCopy>({
      lt: {
        heading: "Pasiūlymai parengti, reikalavimai sutikrinti.",
        lede: "AI agentas parengia komercinius pasiūlymus pagal jūsų kainoraščius, tvarko CRM, peržiūri viešųjų ir privačių pirkimų dokumentus, sutikrina kiekvieną reikalavimą ir parengia pasiūlymą. Kiekvieną rezultatą patikriname mes, o pasiūlymą pasirašo ir pateikia jūsų atsakingas asmuo.",
        send: [
          { item: "Klientų užklausas ir pirkimo dokumentus, pagal kuriuos rengiamas pasiūlymas", format: "El. laiškas, PDF, DOCX" },
          { item: "Kainoraščius, nuolaidų taisykles ir pasiūlymų šablonus", format: "XLSX, DOCX" },
          { item: "Dokumentus, kurių dažniausiai prašoma konkursuose: pažymas, ankstesnes sutartis, specialistų CV", format: "PDF" },
          { item: "Prieigą prie CRM, kurią jau naudojate", format: "Prieiga" },
        ],
        steps: [
          {
            title: "Išrenka, ko prašoma",
            body: "Agentas iš užklausos ar pirkimo dokumentų išrenka prekes ar paslaugas, kiekius, terminus, kvalifikacijos reikalavimus ir pasiūlymų pateikimo datą.",
          },
          {
            title: "Sudaro reikalavimų sąrašą",
            body: "Kiekvieną reikalavimą susieja su atitiktį įrodančiu dokumentu ir pažymi, ko trūksta.",
          },
          {
            title: "Parengia pasiūlymą",
            body: "Pagal kainoraštį ir nuolaidų taisykles apskaičiuoja kainą ir užpildo jūsų šabloną ar pirkimo formas.",
          },
          {
            title: "Atnaujina CRM",
            body: "Įrašo pasiūlymą, kontaktus ir tolesnius veiksmus, sujungia pasikartojančius įrašus ir užpildo trūkstamus laukus.",
          },
          {
            title: "Perduoda patikrinti",
            body: "Pasiūlymą ir reikalavimų sąrašą perduoda mums. Patikriname ir grąžiname jums.",
          },
        ],
        checks: [
          "Ar kiekvienam pirkimo reikalavimui yra jį įrodantis dokumentas",
          "Ar kainos ir nuolaidos atitinka kainoraštį ir jūsų taisykles",
          "Ar pasiūlymas atitinka pirkimo formą ir ar nepraleistas pateikimo terminas",
          "Ar CRM įrašai nesikartoja ir sutampa su pasiūlymu",
        ],
        stops: [
          "Reikalavimo neatitinkate arba trūksta dokumento, kurį turite gauti patys",
          "Kaina mažesnė už jūsų nustatytą ribą arba nuolaida didesnė, nei leidžia jūsų taisyklės",
          "Reikia nuspręsti, ar apskritai dalyvauti konkurse",
        ],
        signatory: {
          act: "Pasirašo ir pateikia",
          who: "Jūsų vadovas ar įgaliotas asmuo",
          text: "Pasirašo pasiūlymą ir pateikia jį pirkėjui ar per pirkimų sistemą.",
        },
        document: tenderChecklistDocument.lt,
      },
      en: {
        heading: "Quotes prepared, requirements checked.",
        lede: "An AI agent prepares quotes from your price lists, keeps the CRM in order, reviews public and private tender documents, checks every requirement and prepares the submission. We check every result, and the person responsible at your company signs and submits it.",
        send: [
          { item: "The customer enquiries and tender documents a quote answers", format: "Email, PDF, DOCX" },
          { item: "Your price lists, discount rules and quote templates", format: "XLSX, DOCX" },
          { item: "The documents tenders usually ask for: certificates, past contracts, CVs of key staff", format: "PDF" },
          { item: "Access to the CRM you already use", format: "Access" },
        ],
        steps: [
          {
            title: "Picks out what is asked",
            body: "From the enquiry or the tender documents the agent picks out the goods or services, quantities, deadlines, qualification requirements and the submission date.",
          },
          {
            title: "Lists the requirements",
            body: "It links each requirement to the document that proves it, and marks what is missing.",
          },
          {
            title: "Prepares the quote",
            body: "It works out the price from your price list and discount rules and fills in your template or the tender forms.",
          },
          {
            title: "Updates the CRM",
            body: "It records the quote, the contacts and the next step, merges duplicate records and fills in missing fields.",
          },
          {
            title: "Hands it over for checking",
            body: "It hands us the quote and the requirements list. We check them and send them back to you.",
          },
        ],
        checks: [
          "Every tender requirement has a document that proves it",
          "Prices and discounts against the price list and your rules",
          "The submission against the tender form and the deadline",
          "No duplicate CRM records, and the record agrees with the quote",
        ],
        stops: [
          "You do not meet a requirement, or a document is missing that you have to obtain yourself",
          "The price falls below your floor, or the discount is larger than your rules allow",
          "Whether to bid at all",
        ],
        signatory: {
          act: "Signs and submits",
          who: "Your director or an authorised person",
          text: "Signs the submission and sends it to the buyer or through the procurement system.",
        },
        document: tenderChecklistDocument.en,
      },
    }),
  },
  {
    workFunction: {
      binder: "finance",
      name: localized({ lt: "Finansai ir apskaita", en: "Finance and accounting" }),
      summary: localized({
        lt: "suveda pirminius dokumentus, sutikrina gaunamas sąskaitas su užsakymais, apskaičiuoja darbo užmokestį, primena apie pradelstus mokėjimus ir parengia PVM deklaraciją bei mėnesio ataskaitas",
        en: "enters source documents, matches incoming invoices to orders, runs payroll, chases overdue payments and prepares the VAT return and the month-end reports",
      }),
      sectors: [sectors.professional, sectors.manufacturing, sectors.logistics],
    },
    record: twinPages({
      lt: {
        path: "/finansai-ir-apskaita",
        title: "Buhalterinė apskaita ir finansai su AI",
        name: "Finansai ir apskaita",
        description:
          "Pirminiai dokumentai, sąskaitos, darbo užmokestis, priminimai apie skolas, PVM deklaracija ir mėnesio ataskaitos. Atlieka AI agentas, tikrina žmogus.",
        date: "2026-12-14",
      },
      en: {
        path: "/en/finance-and-accounting",
        title: "Finance and accounting, done with AI",
        name: "Finance and accounting",
        description:
          "Source documents, invoices, payroll, overdue payment reminders, the VAT return and month-end reports. An AI agent does the work, a person checks it.",
        date: "2026-12-14",
      },
    }),
    copy: localized<WorkPageCopy>({
      lt: {
        heading: "Apskaita sutvarkyta ir patikrinta kas mėnesį.",
        lede: "AI agentas suveda pirminius dokumentus, sutikrina gaunamas sąskaitas su užsakymais, suderina banko išrašus, apskaičiuoja darbo užmokestį, primena klientams apie pradelstus mokėjimus ir parengia PVM deklaraciją bei mėnesio ataskaitas. Kiekvieną rezultatą patikriname mes, o deklaracijas ir ataskaitas tvirtina jūsų atsakingas asmuo.",
        send: [
          { item: "Pirkimo ir pardavimo sąskaitas faktūras: PDF failus, nuotraukas ar e. sąskaitas, tokias, kokias gaunate dabar", format: "PDF, JPG, e. sąskaita" },
          { item: "Mėnesio banko išrašus", format: "PDF, CSV, XML" },
          { item: "Darbo laiko žiniaraščius ir mėnesio pokyčius: priimtus ir atleistus darbuotojus, atostogas, nedarbingumą, premijas", format: "XLSX, el. laiškas" },
          { item: "Biudžetą ir ataskaitų formą, kurią nori matyti vadovybė", format: "XLSX, PPTX" },
          { item: "Prieigą prie apskaitos ir darbo užmokesčio sistemų, kurias jau naudojate", format: "Prieiga" },
        ],
        steps: [
          {
            title: "Suveda dokumentus",
            body: "Agentas nuskaito kiekvieną sąskaitą faktūrą ir kitą pirminį dokumentą ir užregistruoja jį jūsų apskaitos sistemoje pagal jūsų sąskaitų planą.",
          },
          {
            title: "Sutikrina sąskaitas su užsakymais",
            body: "Gautą sąskaitą faktūrą sutikrina su užsakymu bei prekių gavimo dokumentu ir patikrina, ar tokia sąskaita nebuvo gauta anksčiau.",
          },
          {
            title: "Suderina banko išrašus ir primena apie skolas",
            body: "Kiekvieną banko operaciją susieja su dokumentu, o klientams, kurių mokėjimai vėluoja, parengia priminimus pagal jūsų tvarką.",
          },
          {
            title: "Apskaičiuoja darbo užmokestį",
            body: "Pagal žiniaraščius ir sutarčių sąlygas apskaičiuoja darbo užmokestį, atostoginius, GPM ir „Sodros“ įmokas ir parengia deklaracijas.",
          },
          {
            title: "Parengia deklaracijas ir ataskaitas",
            body: "Parengia PVM deklaraciją (FR0600) ir i.SAF rinkmeną, mėnesio ataskaitų rinkinį ir nuokrypių nuo biudžeto analizę.",
          },
          {
            title: "Perduoda patikrinti",
            body: "Viską perduoda mums kartu su neaiškumų sąrašu. Patikriname ir grąžiname jums.",
          },
        ],
        checks: [
          "Ar kiekvienas įrašas atitinka dokumentą: sumos, datos, PVM tarifas ir kodas",
          "Ar nė viena sąskaita neužregistruota du kartus ir ar banko likutis sutampa su apskaitos likučiu",
          "Ar darbo užmokestis, GPM ir „Sodros“ įmokos apskaičiuoti pagal galiojančius tarifus ir sutarčių sąlygas",
          "Ar deklaracijų ir ataskaitų sumos sutampa su apskaitos registrais",
        ],
        stops: [
          "Operacijai reikia sprendimo, kurio jūsų taisyklės nenumato, pavyzdžiui, kaip apskaityti naujos rūšies išlaidas",
          "Sąskaita nesutampa su užsakymu arba pasikeitė tiekėjo banko sąskaita",
          "Nuokrypio negalima paaiškinti įrašais arba reikia profesinio sprendimo, pavyzdžiui, dėl atidėjinių ar vertės sumažėjimo",
          "Įrašas keistų jau uždarytą laikotarpį",
        ],
        signatory: {
          act: "Tvirtina ir pateikia",
          who: "Jūsų vyriausiasis buhalteris ar finansų vadovas",
          text: "Tvirtina mokėjimus, darbo užmokesčio žiniaraštį ir ataskaitas ir pateikia deklaracijas VMI bei „Sodrai“.",
        },
        document: bookkeepingDocument.lt,
      },
      en: {
        heading: "The finance work, done and checked every month.",
        lede: "An AI agent enters your source documents, matches incoming invoices to orders, reconciles the bank, runs payroll, reminds customers about overdue payments and prepares the VAT return and the month-end reports. We check every result, and the person responsible at your company approves the returns and reports.",
        send: [
          { item: "Purchase and sales invoices: PDFs, photos or e-invoices, however they reach you today", format: "PDF, JPG, e-invoice" },
          { item: "The month’s bank statements", format: "PDF, CSV, XML" },
          { item: "Timesheets and the month’s changes: joiners and leavers, holidays, sick leave, bonuses", format: "XLSX, email" },
          { item: "The budget, and the reporting pack management wants to see", format: "XLSX, PPTX" },
          { item: "Access to the accounting and payroll systems you already use", format: "Access" },
        ],
        steps: [
          {
            title: "Enters the documents",
            body: "The agent reads every invoice and other source document and enters it in your accounting system against your chart of accounts.",
          },
          {
            title: "Matches invoices to orders",
            body: "It matches each incoming invoice to its order and goods received note, and checks it has not arrived before.",
          },
          {
            title: "Reconciles the bank and chases payments",
            body: "It matches every bank transaction to a document and, following your rules, drafts reminders to customers whose payments are late.",
          },
          {
            title: "Runs payroll",
            body: "From the timesheets and contract terms it calculates pay, holiday pay, income tax and Sodra contributions, and prepares the filings.",
          },
          {
            title: "Prepares the returns and reports",
            body: "It prepares the VAT return (FR0600) and the i.SAF file, the month-end reporting pack and the variance analysis against budget.",
          },
          {
            title: "Hands it over for checking",
            body: "It hands us everything with a list of what is unclear. We check it and send it back to you.",
          },
        ],
        checks: [
          "Every entry against its document: amounts, dates, VAT rate and code",
          "No invoice posted twice, and the bank balance agrees with the ledger",
          "Pay, income tax and Sodra contributions against the current rates and the contract terms",
          "The returns’ and reports’ totals against the ledgers",
        ],
        stops: [
          "A transaction needs a decision your rules do not cover, such as how to treat a new kind of expense",
          "An invoice does not match its order, or a supplier’s bank account has changed",
          "A variance the entries cannot explain, or a judgement such as a provision or an impairment",
          "An entry would change a period that is already closed",
        ],
        signatory: {
          act: "Approves and submits",
          who: "Your chief accountant or finance lead",
          text: "Approves the payments, the payroll and the reports, and submits the returns to the VMI and Sodra.",
        },
        document: bookkeepingDocument.en,
      },
    }),
  },
  {
    workFunction: {
      binder: "people",
      name: localized({ lt: "Personalo administravimas", en: "HR administration" }),
      summary: localized({
        lt: "rengia darbo sutartis, įsakymus ir pranešimus „Sodrai“, tvarko darbo laiko žiniaraščius, atostogų apskaitą ir naujų darbuotojų dokumentus",
        en: "drafts employment contracts, orders and Sodra notifications, and keeps the timesheets, leave records and onboarding paperwork",
      }),
      sectors: [sectors.manufacturing, sectors.logistics, sectors.professional],
    },
    record: twinPages({
      lt: {
        path: "/personalo-administravimas",
        title: "Personalo administravimas su AI",
        name: "Personalo administravimas",
        description:
          "Darbo sutartys, įsakymai, pranešimai „Sodrai“, darbo laiko žiniaraščiai, atostogų apskaita ir naujų darbuotojų dokumentai. Atlieka AI agentas, tikrina žmogus.",
        date: "2026-12-14",
      },
      en: {
        path: "/en/hr-administration",
        title: "HR administration, done with AI",
        name: "HR administration",
        description:
          "Employment contracts, orders, Sodra notifications, timesheets, leave records and onboarding paperwork. An AI agent does the work, a person checks it.",
        date: "2026-12-14",
      },
    }),
    copy: localized<WorkPageCopy>({
      lt: {
        heading: "Sutartys, įsakymai ir žiniaraščiai parengti.",
        lede: "AI agentas parengia darbo sutartis, įsakymus ir pranešimus „Sodrai“, tvarko darbo laiko žiniaraščius, atostogų apskaitą ir naujų darbuotojų dokumentus. Kiekvieną rezultatą patikriname mes, o dokumentus pasirašo jūsų vadovas.",
        send: [
          { item: "Naujo darbuotojo duomenis ir sutarties sąlygas: pareigas, darbo užmokestį, darbo laiko režimą", format: "El. laiškas, anketa" },
          { item: "Sutarčių, įsakymų ir pranešimų šablonus, jei juos turite", format: "DOCX" },
          { item: "Darbo laiko duomenis ir prašymus suteikti atostogas", format: "XLSX, CSV, el. laiškas" },
          { item: "Prieigą prie personalo sistemos, kurią jau naudojate", format: "Prieiga" },
        ],
        steps: [
          {
            title: "Surenka duomenis",
            body: "Agentas surenka naujo darbuotojo duomenis ir patikrina, ar nieko netrūksta: asmens kodo, adreso, banko sąskaitos, sutarties sąlygų.",
          },
          {
            title: "Parengia sutartį ir įsakymą",
            body: "Pagal jūsų šablonus parengia darbo sutartį, įsakymą dėl priėmimo į darbą ir supažindinimo su darbo tvarkos taisyklėmis lapą.",
          },
          {
            title: "Parengia pranešimą „Sodrai“",
            body: "Pagal sutarties duomenis parengia pranešimą apie darbuotojo priėmimą ar atleidimą.",
          },
          {
            title: "Tvarko žiniaraščius ir atostogas",
            body: "Sudaro darbo laiko žiniaraščius, registruoja atostogas ir skaičiuoja, kiek liko nepanaudotų atostogų dienų.",
          },
          {
            title: "Perduoda patikrinti",
            body: "Dokumentus perduoda mums kartu su sąrašu, ko dar trūksta. Patikriname ir grąžiname jums pasirašyti.",
          },
        ],
        checks: [
          "Ar sutarties sąlygos sutampa su tuo, dėl ko susitarėte: pareigos, darbo užmokestis, darbo laikas",
          "Ar pranešimo „Sodrai“ duomenys sutampa su sutartimi",
          "Ar žiniaraščiai sutampa su atostogų ir nedarbingumo duomenimis",
          "Ar naujo darbuotojo byloje yra visi jūsų tvarkos reikalaujami dokumentai",
        ],
        stops: [
          "Sąlyga, kurios jūsų šablonai nenumato, pavyzdžiui, nekonkuravimo susitarimas",
          "Darbuotojas užsienietis, kuriam reikia leidimo dirbti",
          "Atleidimas darbdavio iniciatyva ar ginčas su darbuotoju",
        ],
        signatory: {
          act: "Pasirašo",
          who: "Jūsų įmonės vadovas ar įgaliotas asmuo",
          text: "Pasirašo darbo sutartį bei įsakymus ir pateikia pranešimą „Sodrai“.",
        },
        document: onboardingDocument.lt,
      },
      en: {
        heading: "Contracts, orders and timesheets prepared.",
        lede: "An AI agent drafts employment contracts, orders and Sodra notifications, and keeps the timesheets, leave records and onboarding paperwork. We check every result, and your manager signs.",
        send: [
          { item: "The new employee’s details and the agreed terms: role, pay, working hours", format: "Email, form" },
          { item: "Your contract, order and notice templates, if you have them", format: "DOCX" },
          { item: "Working-time data and holiday requests", format: "XLSX, CSV, email" },
          { item: "Access to the HR system you already use", format: "Access" },
        ],
        steps: [
          {
            title: "Gathers the details",
            body: "The agent gathers the new employee’s details and checks nothing is missing: personal code, address, bank account, contract terms.",
          },
          {
            title: "Drafts the contract and the order",
            body: "From your templates it drafts the employment contract, the hiring order and the sheet on which the employee acknowledges your work rules.",
          },
          {
            title: "Prepares the Sodra notice",
            body: "It prepares the notice of a joiner or a leaver from the contract details.",
          },
          {
            title: "Keeps the timesheets and leave",
            body: "It draws up the timesheets, records holidays and counts the days of leave left.",
          },
          {
            title: "Hands it over for checking",
            body: "It hands us the documents with a list of what is still missing. We check them and send them back to you to sign.",
          },
        ],
        checks: [
          "The contract terms against what you agreed: role, pay, working hours",
          "The Sodra notice against the contract",
          "The timesheets against the holiday and sick leave data",
          "Every document your rules ask for is in the new employee’s file",
        ],
        stops: [
          "A term your templates do not cover, such as a non-compete clause",
          "A foreign employee who needs a work permit",
          "A dismissal at the employer’s initiative, or a dispute with an employee",
        ],
        signatory: {
          act: "Signs",
          who: "Your director or an authorised person",
          text: "Signs the employment contract and the orders, and submits the notice to Sodra.",
        },
        document: onboardingDocument.en,
      },
    }),
  },
  {
    workFunction: {
      binder: "compliance",
      name: localized({ lt: "Atitiktis ir patikros", en: "Compliance and checks" }),
      summary: localized({
        lt: "atlieka pirminę KYC ir AML peržiūrą, sankcijų ir PEP patikras, tikrina sutartis pagal jūsų taisykles ir žalų dokumentus pagal draudimo sąlygas; galutinį sprendimą priima jūsų atsakingas asmuo",
        en: "does the first KYC and AML review and the sanctions and PEP screening, and checks contracts against your playbook and claim documents against the policy; the final call stays with your own people",
      }),
      sectors: [sectors.financial, sectors.insurance, sectors.professional],
    },
    record: twinPages({
      lt: {
        path: "/atitiktis-ir-patikros",
        title: "KYC, AML ir sutarčių patikros su AI",
        name: "Atitiktis ir patikros",
        description:
          "Pirminė KYC ir AML peržiūra, sankcijų ir PEP patikros, sutarčių ir draudimo žalų dokumentų patikra. Tikrina žmogus, sprendžia jūsų atsakingas asmuo.",
        date: "2026-12-14",
      },
      en: {
        path: "/en/compliance-and-checks",
        title: "Compliance and KYC checks, done with AI",
        name: "Compliance and checks",
        description:
          "First-pass KYC and AML review, sanctions and PEP screening, contract and claim checks. A person checks every result, and your own people decide.",
        date: "2026-12-14",
      },
    }),
    copy: localized<WorkPageCopy>({
      lt: {
        heading: "Patikros atliktos, galutinis sprendimas lieka jums.",
        lede: "AI agentas atlieka pirminę KYC bylų peržiūrą, tikrina klientus pagal sankcijų ir PEP sąrašus, peržiūri operacijų stebėsenos įspėjimus ir draudimo žalų dokumentus, o sutartis palygina su jūsų taisyklėmis. Kiekvieną rezultatą patikriname mes, o galutinį sprendimą priima jūsų atsakingas asmuo.",
        send: [
          { item: "Klientų bylas, sutartis ar žalų dokumentus, kuriuos reikia patikrinti", format: "PDF, JPG, DOCX" },
          { item: "Jūsų politiką ir taisykles: KYC ir AML tvarką, sutarčių reikalavimus, draudimo sąlygas", format: "PDF, DOCX" },
          { item: "Operacijų stebėsenos įspėjimus, jei juos irgi reikia peržiūrėti", format: "CSV, XLSX" },
          { item: "Prieigą prie sistemos, kurią jau naudojate", format: "Prieiga" },
        ],
        steps: [
          {
            title: "Patikrina, ar byla išsami",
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
            title: "Peržiūri sutartis ir žalas",
            body: "Sutartį palygina su jūsų taisyklėmis ir pažymi nukrypimus, o žalos dokumentus sutikrina su draudimo sąlygomis.",
          },
          {
            title: "Parengia išvadą",
            body: "Kiekvienai bylai, sutarčiai ar žalai parengia trumpą išvadą su rizikos įvertinimu ir rekomendacija pagal jūsų taisykles.",
          },
          {
            title: "Perduoda patikrinti",
            body: "Išvadas perduoda mums. Patikriname jas ir perduodame jūsų atsakingam asmeniui.",
          },
        ],
        checks: [
          "Ar byloje nieko netrūksta ir ar dokumentai galioja",
          "Ar sankcijų arba PEP sutapimas tikras, ar tik panašus vardas",
          "Ar prie kiekvieno sutarties nukrypimo nurodyta jūsų taisyklė, kuriai jis prieštarauja",
          "Ar išvada pagrįsta dokumentais ir atitinka jūsų politiką",
        ],
        stops: [
          "Kiekvienas sprendimas priimti klientą, jį atmesti ar nutraukti su juo dalykinius santykius",
          "Tikras ar galimas sankcijų arba PEP sutapimas",
          "Įtartina operacija: ar pranešti FNTT, sprendžia jūsų atitikties pareigūnas",
          "Sutarties sąlyga, kurios jūsų taisyklės nenumato, ar žala, kurią turi įvertinti ekspertas",
        ],
        signatory: {
          act: "Sprendžia",
          who: "Jūsų atitikties pareigūnas, teisininkas ar žalų ekspertas",
          text: "Galutinį sprendimą dėl kiekvieno kliento, sutarties ar žalos priima jis.",
        },
        document: kycNoteDocument.lt,
      },
      en: {
        heading: "Checks done first; the final call is yours.",
        lede: "An AI agent does the first review of KYC files, screens customers against sanctions and PEP lists, and reviews transaction alerts, contracts against your playbook and insurance claim documents. We check every result, and the responsible person at your company makes the final decision.",
        send: [
          { item: "The customer files, contracts or claim documents to be checked", format: "PDF, JPG, DOCX" },
          { item: "Your policies and rules: the KYC and AML policy, your contract playbook, the policy wordings", format: "PDF, DOCX" },
          { item: "The transaction monitoring alerts, where they are part of the work", format: "CSV, XLSX" },
          { item: "Access to the system you already use", format: "Access" },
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
            title: "Reviews contracts and claims",
            body: "It compares a contract with your playbook and marks every deviation, and checks claim documents against the policy.",
          },
          {
            title: "Drafts a finding",
            body: "For each file, contract or claim it drafts a short finding with a risk score and a recommendation under your rules.",
          },
          {
            title: "Hands it over for checking",
            body: "It hands us the findings. We check them and pass them to the responsible person at your company.",
          },
        ],
        checks: [
          "Nothing missing from the file, and every document valid",
          "Whether a sanctions or PEP hit is a real match or only a similar name",
          "Every contract deviation marked with the rule it breaks",
          "Every finding backed by the documents and in line with your policy",
        ],
        stops: [
          "Every decision to take on a customer, turn one away or end the relationship",
          "A real or possible sanctions or PEP match",
          "A suspicious transaction: whether to report it to the FNTT is your compliance officer’s call",
          "A contract term your playbook does not cover, or a claim that needs an adjuster’s judgement",
        ],
        signatory: {
          act: "Decides",
          who: "Your compliance officer, lawyer or claims adjuster",
          text: "The final decision on every customer, contract and claim stays with them.",
        },
        document: kycNoteDocument.en,
      },
    }),
  },
];

/* The six functions, in the order of their pages. The home page's index,
 * the graph's service types and the trial mail read them from here. */
export const workFunctions: WorkFunction[] = workPageList.map((page) => page.workFunction);

/* The records of the function pages, in order. `indexablePages`, the
 * sitemap, the footer and the suite walk it. */
export const workPages: Localized<PageRecord>[] = workPageList.map((page) => page.record);

/* The subject of the trial mail from a function page: the trial, then the
 * function, so the first line we read says which work the reader wants
 * and the click is counted under it. */
export function workTrialSubject(locale: Locale, item: WorkFunction): string {
  return `${trial[locale].subject}: ${item.name[locale]}`;
}

/* The function page at this path, in either language. A route file names
 * its own path, so a path with no record fails the build. */
export function workPageAt(path: string): WorkPage {
  const found = workPageList.find((page) => page.record.lt.path === path || page.record.en.path === path);
  if (!found) throw new Error(`No work page is at ${path}.`);
  return found;
}

/* The id of the home page's list of work, which a function page links back to. */
export const workListId = "work";
