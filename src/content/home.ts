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
      "AI agentas atlieka apskaitą, sąskaitas, darbo užmokestį ar KYC patikras, o žmogus patikrina kiekvieną rezultatą. Fiksuota kaina, dvi savaitės nemokamai.",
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
 * Every word the home page prints, in the order it prints them (spec, "Home
 * page order"). The facts in them come from the outreach email
 * (`scripts/emails.py` of the lead pipeline) and from CONTEXT.md; nothing
 * here is a figure, a client or a testimonial of this offer. The hero's
 * two documents are made up, and the page labels them as an example.
 *
 * The questions are the ones a buyer asks on a first call (spec, user story
 * 20). The page prints them and hands the same list to the graph, so the
 * FAQ node a crawler reads is the copy a reader reads.
 */
export const home = localized({
  lt: {
    hero: {
      heading: "Atliktas darbas, ne dar viena programa.",
      lede: "Buhalterinę apskaitą, sąskaitas, darbo užmokestį ar KYC patikras atlieka AI agentas. Kiekvieną rezultatą patikrinu aš ir už jį atsakau. Jūs mokate fiksuotą mėnesio kainą, mažesnę nei naujo darbuotojo kaštai.",
      how: "Kaip tai vyksta",
      sent: {
        title: "Ką atsiunčiate",
        period: "Lapkričio dokumentai",
        documents: [
          { name: "Pirkimo sąskaitos", kind: "PDF" },
          { name: "Banko išrašas", kind: "XML" },
          { name: "Darbo laiko žiniaraštis", kind: "XLSX" },
        ],
        note: "Taip, kaip siunčiate iki šiol.",
      },
      back: {
        title: "Ką gaunate atgal",
        period: "Lapkričio apskaita",
        done: [
          "Įrašai užregistruoti apskaitoje",
          "Banko išrašas suderintas",
          "PVM deklaracijos projektas parengtas",
        ],
        waiting: "Du klausimai laukia jūsų sprendimo",
        questions: ["Sąskaita be užsakymo numerio", "Mokėjimas be sąskaitos"],
        checkedBy: "Patikrino",
      },
    },
    work: {
      heading: "Kokį darbą perimame",
      fit: "Darbą imame tik tada, kai tinka visos keturios sąlygos:",
      conditions: [
        "už šį darbą šiandien mokama žmogui;",
        "jis kartojasi kas mėnesį;",
        "klaida jame brangiai kainuoja;",
        "didžiąją dalį gali atlikti agentas, o žmogus patikrina ir pasirašo.",
      ],
      main: "Pagrindiniai darbai",
      also: "Taip pat perimame",
      missing:
        "Jūsų darbo nėra sąraše? Parašykite, ir patikrinsiu jį pagal tas pačias keturias sąlygas.",
    },
    how: {
      heading: "Kaip tai vyksta",
      note: "Pirmiausia dvi savaitės bandymo, paskui įprastas mėnuo.",
      steps: [
        {
          label: "Parašote",
          text: "Nurodote, koks tai darbas, kiek maždaug dokumentų susidaro per mėnesį ir kokią sistemą naudojate. Atsakau per vieną darbo dieną.",
        },
        {
          label: "Dvi savaitės su jūsų dokumentais",
          text: "Agentas dirba su jūsų tikrais dokumentais, o aš tikrinu kiekvieną rezultatą, todėl matote, ką gautumėte įprastą mėnesį. Jei rezultatas netiks, nieko nemokate.",
        },
        {
          label: "Fiksuota kaina",
          text: "Po bandymo pagal tikrą darbų apimtį nustatau mėnesio kainą. Jei ji jums tinka, tęsiame.",
        },
        {
          label: "Kas mėnesį",
          text: "Dokumentus siunčiate kaip iki šiol, o atgal gaunate atliktą darbą, patikrintų dalykų sąrašą ir klausimus, kurie laukia jūsų sprendimo.",
        },
      ],
    },
    checks: {
      heading: "Kas tikrina ir kas pasirašo",
      note: "Agentas parengia, aš patikrinu, o pasirašo jūsų žmogus ten, kur parašas priklauso jam.",
      roles: [
        {
          label: "Agentas parengia",
          text: "Atlieka didžiąją darbo dalį: nuskaito dokumentus, suveda įrašus, suderina sąskaitas ir parengia deklaracijų projektus. Kur trūksta duomenų ar reikia sprendimo, sustoja ir palieka klausimą žmogui.",
        },
        {
          label: `${founder} patikrina`,
          text: "Kiekvieną rezultatą patikrinu prieš atiduodamas jums ir už jį atsakau.",
        },
        {
          label: "Jūsų atsakingas asmuo pasirašo",
          text: "Parašas, kurį įstatymas ar jūsų taisyklės skiria žmogui, lieka jums: mokesčių specialistas tvirtina deklaraciją, atitikties pareigūnas priima galutinį KYC sprendimą.",
        },
      ],
      outside: "Agentas savarankiškai nieko nesiunčia už jūsų įmonės ribų.",
    },
    data: {
      heading: "Kur lieka duomenys",
      body: "Duomenys lieka ES: agentas veikia Europos serveriuose, o AI modelį (Claude) naudoju per AWS Bedrock ES regioną. Jei reikia, agentą įdiegiu jūsų infrastruktūroje.",
      training: "Jūsų dokumentų nenaudoju AI modeliams mokyti.",
      privacy: "Kaip tvarkomi duomenys",
    },
    price: {
      heading: "Kiek kainuoja",
      rule: "Fiksuota mėnesio kaina nustatoma po bandymo, pagal tikrą darbų apimtį, ir visada mažesnė nei šios pozicijos kaštai jums. Be atrankos, apmokymo ir atostogų pavadavimo.",
      hire: {
        title: "Naujo darbuotojo kaštai",
        items: [
          "Bruto atlyginimas",
          "Darbdavio „Sodros“ įmokos",
          "Atranka",
          "Apmokymas",
          "Pavadavimas atostogų ir ligos metu",
        ],
      },
      fee: {
        title: "Atliktas darbas",
        items: [
          "Viena fiksuota mėnesio kaina",
          "Nustatoma po bandymo pagal tikrą apimtį",
          "Visada mažesnė nei pozicijos kaštai",
        ],
      },
      note: "Kainos skaičiumi čia nerašau: ji priklauso nuo jūsų darbų apimties, o apimtį parodo bandymas.",
    },
    founder: {
      heading: `Kas stovi už ${brand}`,
      role: "Įkūrėjas, Vilnius",
      bio: "Esu programuotojas ir dirbu su AI agentais, kurie atlieka šį darbą. Kiekvieną rezultatą tikrinu pats ir už jį atsakau.",
      about: "Apie mane ir šešios rekomendacijos",
      clients: "Prieš tai kūriau programinę įrangą šioms įmonėms",
      referenceNote:
        "Tai rekomendacija apie mano ankstesnį programuotojo darbą, ne apie šią paslaugą. Ji cituojama originalo kalba.",
    },
    questions: {
      heading: "Klausimai",
      note: "Tai, ko paklaustumėte per pirmą pokalbį.",
      items: [
        {
          q: "Ar reikės diegti ar mokytis naują programą?",
          a: "Ne. Perkate atliktą darbą, ne programą: nieko nereikia diegti, mokytis ar prižiūrėti. Dokumentus siunčiate kaip iki šiol, o atgal gaunate rezultatą.",
        },
        {
          q: "Kas bus, jei agentas suklys?",
          a: "Kiekvieną rezultatą patikrinu prieš atiduodamas jums, todėl agento klaida pirmiausia turi praeiti pro mane. Jei klaidą vis tiek rasite, ją ištaisau ir pakeičiu patikrą, kad ji nepasikartotų.",
        },
        {
          q: "Kas atsako už rezultatą?",
          a: "Aš. Kiekvieną rezultatą patikrinu ir už jį atsakau, o mano atsakomybė pagal sutartį neviršija mėnesio kainos. Parašas, kurį įstatymas skiria jūsų žmogui, pavyzdžiui, mokesčių specialistui ar atitikties pareigūnui, lieka jums.",
        },
        {
          q: "Su kokiomis sistemomis dirbate?",
          a: "Su ta, kurią naudojate dabar. Bandymo pradžioje sutariame, kaip agentas gauna dokumentus ir kur grąžina rezultatą: tiesiai į jūsų sistemą arba failu, kurį importuojate.",
        },
        {
          q: "Kiek laiko užtrunka pradėti?",
          a: "Atsakau per vieną darbo dieną. Bandymas prasideda, kai tik sutariame, kokius dokumentus siunčiate ir kur grąžinti rezultatą.",
        },
        {
          q: "Ar galiu bet kada sustoti?",
          a: "Taip. Per bandymą galite sustoti bet kada ir nieko nemokate. Vėliau sutartį galite nutraukti bet kurio mėnesio pabaigoje.",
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
      sent: {
        title: "What you send",
        period: "November’s documents",
        documents: [
          { name: "Purchase invoices", kind: "PDF" },
          { name: "Bank statement", kind: "XML" },
          { name: "Payroll timesheet", kind: "XLSX" },
        ],
        note: "The way you send them today.",
      },
      back: {
        title: "What comes back",
        period: "November’s books",
        done: ["Entries posted to the ledger", "Bank reconciled", "VAT return drafted"],
        waiting: "Two items wait for your decision",
        questions: ["Invoice with no order number", "Payment with no invoice"],
        checkedBy: "Checked by",
      },
    },
    work: {
      heading: "The work we take on",
      fit: "We take a piece of work only when all four hold:",
      conditions: [
        "a person is paid to do it today;",
        "it repeats every month;",
        "a mistake in it is expensive;",
        "an agent can do most of it while a person checks and signs.",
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
          label: "You write",
          text: "Tell me which work it is, roughly how many documents it takes a month and which system you use. I reply within one working day.",
        },
        {
          label: "Two weeks on your documents",
          text: "The agent works on your real documents and I check every result, so you see what a normal month would bring. If the result isn’t good enough, you pay nothing.",
        },
        {
          label: "One fixed fee",
          text: "After the trial I set the monthly fee from the real volume. If it suits you, we carry on.",
        },
        {
          label: "Every month",
          text: "You send the documents as you do today. Back come the finished work, a list of what was checked and the items that wait for your decision.",
        },
      ],
    },
    checks: {
      heading: "Who checks, and who signs",
      note: "The agent prepares, I check, and your own person signs wherever the signature belongs to them.",
      roles: [
        {
          label: "The agent prepares",
          text: "It does most of the work: reads the documents, posts the entries, reconciles the accounts and drafts the returns. Where data is missing or a decision is needed, it stops and leaves the question for a person.",
        },
        {
          label: `${founder} checks`,
          text: "I check every result before it reaches you, and I answer for it.",
        },
        {
          label: "Your signatory signs",
          text: "A sign-off the law or your own rules give to a person stays with you: your tax specialist approves the return, and your compliance officer makes the final KYC call.",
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
      rule: "One fixed monthly fee, set after the trial from the real volume, and always lower than what the role costs you. No recruiting, training or holiday cover.",
      hire: {
        title: "What a hire costs you",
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
          a: "I do. I check every result and answer for it, and the agreement limits liability to the monthly fee. A sign-off the law gives to your own person, such as your tax specialist or compliance officer, stays with you.",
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
