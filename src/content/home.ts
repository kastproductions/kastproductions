import { localized } from "./locale";
import { twinPages } from "./records";
import { brand, founder } from "./site";

/* ---------------------------------------------------------------------------
 * The home page
 *
 * Its record, and every word it prints, in both languages. The hero's
 * heading and lede carry the offer as the spec fixes it (`spec.md`, "The
 * message, fixed"): a word may move for rhythm, the claim may not.
 *
 * The home page's title is stated whole, brand and all, because it is the
 * site's title as well: the manifest and the unfurl image take it, and
 * `pageMetadata` adds no brand to it a second time.
 * ------------------------------------------------------------------------- */
export const homePage = twinPages({
  lt: {
    path: "/",
    title: "Buhalterinė apskaita ir sąskaitos su AI | KastProductions",
    name: "Pradžia",
    description:
      "Apskaitą, sąskaitas, darbo užmokestį ar KYC patikras perima AI agentas, o kiekvieną rezultatą patikrina žmogus. Fiksuota kaina, dvi savaitės nemokamai.",
    date: "2026-12-13",
  },
  en: {
    path: "/en",
    title: "Bookkeeping and invoices, done with AI | KastProductions",
    name: "Home",
    description:
      "An AI agent does your bookkeeping, invoices, payroll or KYC checks, and a person checks every result. One fixed monthly fee, two weeks free.",
    date: "2026-12-13",
  },
});


/*
 * What the hero's made-up invoice says the same way in both languages: it
 * is a Lithuanian invoice, so its parties, codes, dates and figures stay as
 * a Lithuanian invoice prints them (comma decimals, ISO dates), and only its
 * labels follow the page's language. The company codes are well formed
 * (nine digits with a valid check digit) and chosen to look like
 * placeholders; the seller's name says it is an example.
 */
export const exampleInvoice = {
  date: "2026-11-28",
  checkedOn: "2026-12-02",
  seller: {
    name: "UAB „Pavyzdys“",
    code: "300000003",
    vatCode: "LT100000000313",
    address: "Pavyzdžių g. 1, Vilnius",
  },
  buyer: {
    name: "UAB „Jūsų įmonė“",
    code: "301234564",
    vatCode: "LT100012345613",
    address: "Pavyzdžių g. 7, Vilnius",
  },
  net: "382,00",
  vat: "80,22",
  total: "462,22",
};

/*
 * Every word the home page prints, in the order it prints them (spec, "Home
 * page order"). The facts in them come from the outreach email
 * (`scripts/emails.py` of the lead pipeline) and from CONTEXT.md; nothing
 * here is a figure, a client or a testimonial of this offer. The hero's
 * invoice and the ledger entry it became are made up (`exampleInvoice`),
 * and the page labels them as an example.
 *
 * The questions are the ones a buyer asks on a first call (spec, user story
 * 20). The page prints them and hands the same list to the graph, so the
 * FAQ node a crawler reads is the copy a reader reads.
 */
export const home = localized({
  lt: {
    hero: {
      heading: "Atliktas darbas, ne dar viena programa.",
      lede: "Buhalterinę apskaitą, sąskaitų tvarkymą, darbo užmokesčio skaičiavimą ar KYC patikras atlieka AI agentas. Kiekvieną rezultatą patikrinu aš ir už jį atsakau. Jūs mokate fiksuotą mėnesio kainą, mažesnę, nei kainuotų naujas darbuotojas.",
      how: "Kaip tai vyksta",
      caption: "Pirkimo sąskaita ir patikrintas apskaitos įrašas",
      invoice: {
        title: "PVM sąskaita faktūra",
        number: "Serija PVZ Nr. 00412",
        dateLabel: "Data",
        sellerLabel: "Pardavėjas",
        buyerLabel: "Pirkėjas",
        codeLabel: "Įm. k.",
        vatCodeLabel: "PVM k.",
        columns: { item: "Prekė ar paslauga", quantity: "Kiekis", price: "Kaina", amount: "Suma, Eur" },
        lines: [
          { item: "Biuro popierius A4, 80 g/m²", quantity: "10 dėž.", price: "24,00", amount: "240,00" },
          { item: "Spausdintuvo kasetė", quantity: "2 vnt.", price: "63,50", amount: "127,00" },
          { item: "Pristatymas", quantity: "1", price: "15,00", amount: "15,00" },
        ],
        net: "Suma be PVM",
        vat: "PVM 21 %",
        total: "Iš viso",
        inWords: "Suma žodžiais: keturi šimtai šešiasdešimt du eurai, dvidešimt du centai",
      },
      entry: {
        title: "Apskaitos įrašas",
        vatCode: "PVM kodas PVM1",
        columns: { account: "Sąskaita", debit: "Debetas", credit: "Kreditas" },
        rows: [
          { account: "6304 Kanceliarinių prekių sąnaudos", debit: "382,00", credit: "" },
          { account: "2441 Gautinas PVM", debit: "80,22", credit: "" },
          { account: "4430 Skolos tiekėjams", debit: "", credit: "462,22" },
        ],
        checkedBy: "Patikrino",
      },
    },
    work: {
      heading: "Kokį darbą perimame",
      fit: "Darbą perimame tik tada, kai jis atitinka visas keturias sąlygas.",
      conditions: [
        "Už šį darbą šiandien mokama žmogui.",
        "Jis kartojasi kas mėnesį.",
        "Klaida jame brangiai kainuoja.",
        "Didžiąją dalį gali atlikti agentas, o žmogus patikrina ir pasirašo.",
      ],
      main: "Pagrindiniai darbai",
      also: "Taip pat perimame",
      missing:
        "Jūsų darbo sąraše nėra? Parašykite, o aš patikrinsiu, ar jis atitinka tas pačias keturias sąlygas.",
    },
    how: {
      heading: "Kaip tai vyksta",
      note: "Pirmiausia dvi savaites bandome, paskui dirbame kas mėnesį.",
      steps: [
        {
          when: "Šiandien",
          label: "Parašote",
          text: "Nurodote, koks tai darbas, kiek maždaug dokumentų susidaro per mėnesį ir kokią sistemą naudojate. Atsakau per vieną darbo dieną.",
        },
        {
          when: "1–14 diena",
          label: "Dvi savaitės su jūsų dokumentais",
          text: "Agentas dirba su jūsų tikrais dokumentais, o aš tikrinu kiekvieną rezultatą, todėl matote, ką gautumėte įprastą mėnesį. Jei rezultatas netiks, nieko nemokėsite.",
        },
        {
          when: "Po bandymo",
          label: "Fiksuota kaina",
          text: "Po bandymo pagal tikrą darbų apimtį nustatau mėnesio kainą. Jei ji jums tinka, dirbame toliau.",
        },
        {
          when: "Nuo tada",
          label: "Kas mėnesį",
          text: "Dokumentus siunčiate kaip iki šiol. Atgal gaunate atliktą darbą, sąrašą to, kas patikrinta, ir klausimus, kuriuos spręsti turite jūs.",
        },
      ],
    },
    checks: {
      heading: "Kas tikrina ir kas pasirašo",
      note: "Agentas parengia, aš patikrinu, o ten, kur reikia jūsų darbuotojo parašo, pasirašo jis.",
      roles: [
        {
          act: "Parengia",
          who: "AI agentas",
          text: "Atlieka didžiąją darbo dalį: nuskaito dokumentus, suveda įrašus, suderina sąskaitų likučius ir parengia deklaracijų projektus. Jei trūksta duomenų ar reikia priimti sprendimą, sustoja ir palieka klausimą žmogui.",
        },
        {
          act: "Patikrina",
          who: founder,
          text: "Kiekvieną rezultatą patikrinu prieš atiduodamas jums ir už jį atsakau.",
        },
        {
          act: "Pasirašo",
          who: "Jūsų atsakingas asmuo",
          text: "Kur įstatymas ar jūsų vidaus taisyklės reikalauja žmogaus parašo, pasirašo jūsų darbuotojas: deklaraciją tvirtina mokesčių specialistas, galutinį KYC sprendimą priima atitikties pareigūnas.",
        },
      ],
      outside: "Agentas savarankiškai nieko nesiunčia už jūsų įmonės ribų.",
    },
    data: {
      heading: "Kur lieka jūsų duomenys",
      body: "Duomenys lieka ES: agentas veikia Europos serveriuose, o AI modelį (Claude) naudoju per AWS Bedrock ES regioną. Jei reikia, agentą įdiegiu jūsų infrastruktūroje.",
      training: "Jūsų dokumentų nenaudoju AI modeliams mokyti.",
      privacy: "Kaip tvarkomi duomenys",
    },
    price: {
      heading: "Kiek kainuoja",
      hire: {
        title: "Naujas darbuotojas",
        total: "Penkios sąnaudų eilutės",
        items: [
          "Bruto darbo užmokestis",
          "Darbdavio „Sodros“ įmokos",
          "Atranka",
          "Mokymas",
          "Pavadavimas atostogų ir ligos metu",
        ],
      },
      fee: {
        title: "Atliktas darbas",
        total: "Viena fiksuota kaina, visada mažesnė",
        items: [
          "Viena fiksuota mėnesio kaina",
          "Nustatoma po bandymo pagal tikrą darbų apimtį",
          "Visada mažesnė, nei jums kainuoja ši pozicija",
        ],
      },
      note: "Konkrečios sumos čia nenurodau: kaina priklauso nuo jūsų darbų apimties, o ją parodo bandymas.",
    },
    founder: {
      heading: `Apie ${brand} įkūrėją`,
      role: "Įkūrėjas, Vilnius",
      bio: "Esu programuotojas ir dirbu su AI agentais, kurie atlieka šį darbą. Kiekvieną rezultatą tikrinu pats ir už jį atsakau.",
      about: "Apie mane ir šešias rekomendacijas",
      clients: "Prieš tai kūriau programinę įrangą šioms įmonėms",
      referenceNote:
        "Tai rekomendacija apie mano ankstesnį programuotojo darbą, ne apie šią paslaugą. Ji cituojama originalo kalba.",
    },
    questions: {
      heading: "Klausimai",
      note: "Tai, ko paklaustumėte per pirmąjį pokalbį.",
      items: [
        {
          q: "Ar reikės diegti naują programą ar mokytis ja naudotis?",
          a: "Ne. Perkate atliktą darbą, ne programą: nieko nereikia diegti, mokytis ar prižiūrėti. Dokumentus siunčiate kaip iki šiol, o atgal gaunate rezultatą.",
        },
        {
          q: "Kas bus, jei agentas suklys?",
          a: "Kiekvieną rezultatą patikrinu prieš atiduodamas jums, todėl agento klaida pirmiausia turi praeiti pro mane. Jei klaidą vis tiek rasite, ją ištaisysiu ir pakeisiu patikrą, kad ji nepasikartotų.",
        },
        {
          q: "Kas atsako už rezultatą?",
          a: "Aš. Kiekvieną rezultatą patikrinu ir už jį atsakau, o mano atsakomybė pagal sutartį neviršija mėnesio kainos. Dokumentus, kuriuos pagal įstatymą turi pasirašyti jūsų darbuotojas, pavyzdžiui, mokesčių specialistas ar atitikties pareigūnas, ir toliau pasirašo jis.",
        },
        {
          q: "Su kokiomis sistemomis dirbate?",
          a: "Su ta, kurią naudojate dabar. Bandymo pradžioje sutariame, kaip agentas gaus dokumentus ir kur grąžins rezultatą: tiesiai į jūsų sistemą arba failu, kurį importuosite patys.",
        },
        {
          q: "Per kiek laiko galime pradėti?",
          a: "Atsakau per vieną darbo dieną. Bandymą pradedame, kai tik sutariame, kokius dokumentus atsiųsite ir kur grąžinti rezultatą.",
        },
        {
          q: "Ar galiu bet kada atsisakyti paslaugos?",
          a: "Taip. Bandymo galite atsisakyti bet kada ir nieko nemokėsite. Vėliau sutartį galite nutraukti bet kurio mėnesio pabaigoje.",
        },
        {
          q: "Kaip užtikrinate konfidencialumą?",
          a: "Jūsų dokumentus mato tik agentas ir aš. Jie tvarkomi ES, nenaudojami AI modeliams mokyti, o konfidencialumo įsipareigojimai įrašomi į sutartį.",
        },
      ],
    },
    closing: {
      heading: "Išbandykite su savo dokumentais.",
      body: "Parašykite, koks tai darbas, kiek maždaug dokumentų susidaro per mėnesį ir kokią sistemą naudojate. Atsakysiu per vieną darbo dieną.",
    },
  },
  en: {
    hero: {
      heading: "Finished work, not another piece of software.",
      lede: "An AI agent does your bookkeeping, invoices, payroll or KYC checks. I check every result and answer for it. You pay one fixed monthly fee, lower than the cost of a new hire.",
      how: "How it works",
      caption: "A Lithuanian purchase invoice and its checked ledger entry",
      invoice: {
        title: "VAT invoice",
        number: "Series PVZ No. 00412",
        dateLabel: "Date",
        sellerLabel: "Seller",
        buyerLabel: "Buyer",
        codeLabel: "Reg. no.",
        vatCodeLabel: "VAT no.",
        columns: { item: "Goods or service", quantity: "Qty", price: "Price", amount: "Amount, EUR" },
        lines: [
          { item: "Office paper A4, 80 g/m²", quantity: "10 boxes", price: "24,00", amount: "240,00" },
          { item: "Printer cartridge", quantity: "2 pcs", price: "63,50", amount: "127,00" },
          { item: "Delivery", quantity: "1", price: "15,00", amount: "15,00" },
        ],
        net: "Total before VAT",
        vat: "VAT 21 %",
        total: "Total",
        inWords: "In words: four hundred and sixty-two euros and twenty-two cents",
      },
      entry: {
        title: "Ledger entry",
        vatCode: "VAT code PVM1",
        columns: { account: "Account", debit: "Debit", credit: "Credit" },
        rows: [
          { account: "6304 Office supplies expense", debit: "382,00", credit: "" },
          { account: "2441 VAT receivable", debit: "80,22", credit: "" },
          { account: "4430 Payables to suppliers", debit: "", credit: "462,22" },
        ],
        checkedBy: "Checked by",
      },
    },
    work: {
      heading: "The work we take on",
      fit: "We take a piece of work only when all four hold.",
      conditions: [
        "A person is paid to do it today.",
        "It repeats every month.",
        "A mistake in it is expensive.",
        "An agent can do most of it while a person checks and signs.",
      ],
      main: "The main work",
      also: "We also take on",
      missing: "Not on the list? Write, and I’ll check your work against the same four conditions.",
    },
    how: {
      heading: "How it works",
      note: "First a two-week trial, then the month as usual.",
      steps: [
        {
          when: "Today",
          label: "You write",
          text: "Tell me which work it is, roughly how many documents it takes a month and which system you use. I reply within one working day.",
        },
        {
          when: "Days 1–14",
          label: "Two weeks on your documents",
          text: "The agent works on your real documents and I check every result, so you see what a normal month would bring. If the result isn’t good enough, you pay nothing.",
        },
        {
          when: "After the trial",
          label: "One fixed fee",
          text: "After the trial I set the monthly fee from the real volume. If it suits you, we carry on.",
        },
        {
          when: "From then on",
          label: "Every month",
          text: "You send the documents as you do today and get back the finished work, a list of what was checked and the items that wait for your decision.",
        },
      ],
    },
    checks: {
      heading: "Who checks, and who signs",
      note: "The agent prepares, I check, and where a signature has to come from your side, your own signatory signs.",
      roles: [
        {
          act: "Prepared by",
          who: "The AI agent",
          text: "It does most of the work: reads the documents, posts the entries, reconciles the accounts and drafts the returns. Where data is missing or a decision is needed, it stops and leaves the question for a person.",
        },
        {
          act: "Checked by",
          who: founder,
          text: "I check every result before it reaches you, and I answer for it.",
        },
        {
          act: "Signed by",
          who: "Your signatory",
          text: "Where the law or your own rules require a person’s signature, your own staff sign: your tax specialist approves the return, and your compliance officer makes the final KYC call.",
        },
      ],
      outside: "The agent sends nothing outside your company on its own.",
    },
    data: {
      heading: "Where your data stays",
      body: "Your data stays in the EU: the agent runs on European servers, and I use the AI model (Claude) through the AWS Bedrock EU region. If you need it, I install the agent on your own infrastructure.",
      training: "Your documents are never used to train AI models.",
      privacy: "How data is handled",
    },
    price: {
      heading: "What it costs",
      hire: {
        title: "A new hire",
        total: "Five lines of cost",
        items: [
          "Gross salary",
          "The employer’s social security contributions",
          "Recruiting",
          "Training",
          "Cover for holidays and sick days",
        ],
      },
      fee: {
        title: "The finished work",
        total: "One fixed fee, always lower",
        items: [
          "One fixed monthly fee",
          "Set after the trial from the real volume",
          "Always lower than the role costs you",
        ],
      },
      note: "I don’t print a number here: the fee depends on your volume, and the trial shows what that is.",
    },
    founder: {
      heading: `Who is behind ${brand}`,
      role: "Founder, Vilnius",
      bio: "I’m a software engineer and I run the AI agents that do this work. I check every result myself and answer for it.",
      about: "About me, and six references",
      clients: "Before this, I built software for these companies",
      referenceNote:
        "This reference is about my earlier work as a software engineer, not about this service.",
    },
    questions: {
      heading: "Questions",
      note: "What you would ask on a first call.",
      items: [
        {
          q: "Will we have to install or learn new software?",
          a: "No. You buy the finished work, not software: there is nothing to install, learn or run. You send the documents as you do today and get the result back.",
        },
        {
          q: "What if the agent makes a mistake?",
          a: "I check every result before it reaches you, so a mistake by the agent has to get past me first. If you still find one, I correct it and change the check so it does not happen again.",
        },
        {
          q: "Who answers for the result?",
          a: "I do. I check every result and answer for it, and the agreement limits liability to the monthly fee. Anything the law requires one of your staff to sign, such as your tax specialist or compliance officer, they still sign.",
        },
        {
          q: "Which systems do you work with?",
          a: "The one you use today. At the start of the trial we agree how the agent receives the documents and where it puts the result: straight into your system, or as a file you import.",
        },
        {
          q: "How long does it take to start?",
          a: "I reply within one working day. The trial starts as soon as we agree which documents you send and where the result goes.",
        },
        {
          q: "Can I stop at any time?",
          a: "Yes. During the trial you can stop at any time and pay nothing. After it, you can end the agreement at the end of any month.",
        },
        {
          q: "How do you keep our documents confidential?",
          a: "Only the agent and I see your documents. They are processed in the EU and never used to train AI models, and the agreement sets out the confidentiality duties.",
        },
      ],
    },
    closing: {
      heading: "Try it on your own documents.",
      body: "Write and tell me which work it is, roughly how many documents it takes a month, and which system you use. I reply within one working day.",
    },
  },
});
