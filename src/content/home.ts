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
    title: "Pasikartojantis darbas, atliktas su AI | KastProductions",
    name: "Pradžia",
    description:
      "Užsakymus, klientų užklausas, dokumentus ir patikras perima AI agentas, o kiekvieną rezultatą patikrina žmogus. Fiksuota kaina, dvi savaitės nemokamai.",
    date: "2026-12-14",
  },
  en: {
    path: "/en",
    title: "Repetitive work, done with AI | KastProductions",
    name: "Home",
    description:
      "An AI agent takes over orders, customer requests, documents and checks, and a person checks every result. One fixed monthly fee, two weeks free.",
    date: "2026-12-14",
  },
});


/*
 * The hero's made-up work log: one day of the agent's work across the six
 * functions (ADR-0012), what came in and what was done, each line ticked by
 * the checker but one, which waits for the client's decision. Its times and
 * dates are the same in both languages; its words follow the page's.
 */
export const exampleLog = {
  date: "2026-12-11",
  times: ["08:14", "09:02", "10:37", "11:20", "13:45", "15:10"],
};

/*
 * Every word the home page prints, in the order it prints them (spec, "Home
 * page order"). The facts in them come from the outreach email
 * (`scripts/emails.py` of the lead pipeline) and from CONTEXT.md; nothing
 * here is a figure, a client or a testimonial of this offer. The hero's
 * work log is made up (`exampleLog`), and the page labels it as an example.
 *
 * The questions are the ones a buyer asks on a first call (spec, user story
 * 20). The page prints them and hands the same list to the graph, so the
 * FAQ node a crawler reads is the copy a reader reads.
 */
export const home = localized({
  lt: {
    hero: {
      heading: "Atliktas darbas, ne dar viena programa.",
      lede: "Pasikartojantį darbą, kurį jūsų komanda atlieka kasdien, perima AI agentas: užsakymus, klientų užklausas, dokumentus, ataskaitas ar patikras. Kiekvieną rezultatą patikrinu aš ir už jį atsakau. Jūs mokate fiksuotą mėnesio kainą, mažesnę, nei kainuotų naujas darbuotojas.",
      how: "Kaip tai vyksta",
      caption: "Vienos dienos darbai skirtingose srityse",
      log: {
        title: "Darbų žurnalas",
        columns: { time: "Laikas", received: "Gauta", done: "Atlikta" },
        lines: [
          { area: "Užsakymai", received: "Užsakymas el. paštu, 14 eilučių", done: "Suvestas į ERP, patvirtinimas parengtas" },
          { area: "Užklausos", received: "Prašymas grąžinti prekę", done: "Atitinka grąžinimo taisykles, atsakymas parengtas" },
          { area: "Logistika", received: "CMR ir sąskaita už krovinį", done: "Sutikrinta su užsakymu, sutampa" },
          { area: "Finansai", received: "Tiekėjo sąskaita", done: "Užregistruota ir susieta su užsakymu" },
          { area: "Personalas", received: "Naujo darbuotojo duomenys", done: "Sutartis ir pranešimas „Sodrai“ parengti" },
          { area: "Atitiktis", received: "Naujo kliento anketa", done: "Sankcijų sąrašuose nėra, PEP sąraše panašus vardas" },
        ],
        open: "Laukia jūsų sprendimo",
        question: "Naujo kliento vardas panašus į PEP sąraše esančio asmens vardą. Ar tai tas pats asmuo?",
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
      main: "Darbo sritys",
      sectors: "Šakos, kuriose toks darbas kartojasi",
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
          text: "Nurodote, koks tai darbas, kiek maždaug dokumentų ar užklausų susidaro per mėnesį ir kokią sistemą naudojate. Atsakau per vieną darbo dieną.",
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
          text: "Atlieka didžiąją darbo dalį: nuskaito laiškus ir dokumentus, suveda duomenis į jūsų sistemas, parengia atsakymų ir dokumentų projektus. Jei trūksta duomenų ar reikia priimti sprendimą, sustoja ir palieka klausimą žmogui.",
        },
        {
          act: "Patikrina",
          who: founder,
          text: "Kiekvieną rezultatą patikrinu prieš atiduodamas jums ir už jį atsakau.",
        },
        {
          act: "Pasirašo",
          who: "Jūsų atsakingas asmuo",
          text: "Kur įstatymas ar jūsų vidaus taisyklės reikalauja žmogaus parašo ar sprendimo, pasirašo ar sprendžia jūsų darbuotojas: darbo sutartį pasirašo vadovas, o galutinį KYC sprendimą priima atitikties pareigūnas.",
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
      hire: { title: "Naujas darbuotojas", total: "Penkios sąnaudų eilutės" },
      fee: { title: "Atliktas darbas", total: "Viena fiksuota kaina, visada mažesnė" },
      rows: [
        { hire: "Bruto darbo užmokestis", fee: "Viena fiksuota mėnesio kaina" },
        { hire: "Darbdavio „Sodros“ įmokos", fee: "Įskaičiuota" },
        { hire: "Atranka", fee: "Nereikia" },
        { hire: "Mokymas", fee: "Nereikia" },
        { hire: "Pavadavimas atostogų ir ligos metu", fee: "Nereikia" },
      ],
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
          q: "Ar tai tinka mūsų šakai?",
          a: "Tinka, jei darbas atitinka keturias sąlygas: už jį šiandien mokama žmogui, jis kartojasi kas mėnesį, klaida jame brangiai kainuoja, o didžiąją dalį gali atlikti agentas. Šaka čia mažiau svarbi nei pats darbas, o bandymas su jūsų dokumentais parodo, ar jis tinka.",
        },
        {
          q: "Kas bus, jei agentas suklys?",
          a: "Kiekvieną rezultatą patikrinu prieš atiduodamas jums, todėl agento klaida pirmiausia turi praeiti pro mane. Jei klaidą vis tiek rasite, ją ištaisysiu ir pakeisiu patikrą, kad ji nepasikartotų.",
        },
        {
          q: "Kas atsako už rezultatą?",
          a: "Aš. Kiekvieną rezultatą patikrinu ir už jį atsakau, o mano atsakomybė pagal sutartį neviršija mėnesio kainos. Dokumentus, kuriuos pagal įstatymą turi pasirašyti jūsų darbuotojas, pavyzdžiui, vadovas ar atitikties pareigūnas, ir toliau pasirašo jis.",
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
      body: "Parašykite, koks tai darbas, kiek maždaug dokumentų ar užklausų susidaro per mėnesį ir kokią sistemą naudojate. Atsakysiu per vieną darbo dieną.",
    },
  },
  en: {
    hero: {
      heading: "Finished work, not another piece of software.",
      lede: "An AI agent takes over the repetitive work your team does every day: orders, customer requests, documents, reports and checks. I check every result and answer for it. You pay one fixed monthly fee, lower than the cost of a new hire.",
      how: "How it works",
      caption: "One day’s work across functions",
      log: {
        title: "Work log",
        columns: { time: "Time", received: "Came in", done: "Done" },
        lines: [
          { area: "Orders", received: "An order by email, 14 lines", done: "Entered in the ERP, confirmation drafted" },
          { area: "Requests", received: "A request to return an item", done: "Within the returns rules, reply drafted" },
          { area: "Logistics", received: "CMR and invoice for a load", done: "Matched to the order, both agree" },
          { area: "Finance", received: "A supplier invoice", done: "Posted and linked to its order" },
          { area: "HR", received: "A new employee’s details", done: "Contract and Sodra notice drafted" },
          { area: "Compliance", received: "A new client’s questionnaire", done: "No sanctions match, a similar name on the PEP list" },
        ],
        open: "Waiting for your decision",
        question: "The new client’s name is close to a person’s on the PEP list. Is it the same person?",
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
      main: "Areas of work",
      sectors: "Sectors where this work repeats",
      missing: "Not on the list? Write, and I’ll check your work against the same four conditions.",
    },
    how: {
      heading: "How it works",
      note: "First a two-week trial, then the month as usual.",
      steps: [
        {
          when: "Today",
          label: "You write",
          text: "Tell me which work it is, roughly how many documents or requests it takes a month and which system you use. I reply within one working day.",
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
          text: "It does most of the work: reads the emails and documents, enters the data in your systems, and drafts the replies and documents. Where data is missing or a decision is needed, it stops and leaves the question for a person.",
        },
        {
          act: "Checked by",
          who: founder,
          text: "I check every result before it reaches you, and I answer for it.",
        },
        {
          act: "Signed by",
          who: "Your signatory",
          text: "Where the law or your own rules require a person’s signature or decision, your own staff give it: your director signs an employment contract, and your compliance officer makes the final KYC call.",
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
      hire: { title: "A new hire", total: "Five lines of cost" },
      fee: { title: "The finished work", total: "One fixed fee, always lower" },
      rows: [
        { hire: "Gross salary", fee: "One fixed monthly fee" },
        { hire: "The employer’s social security contributions", fee: "Included" },
        { hire: "Recruiting", fee: "Not needed" },
        { hire: "Training", fee: "Not needed" },
        { hire: "Cover for holidays and sick days", fee: "Not needed" },
      ],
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
          q: "Does this work in our sector?",
          a: "It does if the work meets the four conditions: a person is paid to do it today, it repeats every month, a mistake in it is expensive, and an agent can do most of it. The sector matters less than the work itself, and the trial on your documents shows whether it fits.",
        },
        {
          q: "What if the agent makes a mistake?",
          a: "I check every result before it reaches you, so a mistake by the agent has to get past me first. If you still find one, I correct it and change the check so it does not happen again.",
        },
        {
          q: "Who answers for the result?",
          a: "I do. I check every result and answer for it, and the agreement limits liability to the monthly fee. Anything the law requires one of your staff to sign, such as your director or compliance officer, they still sign.",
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
      body: "Write and tell me which work it is, roughly how many documents or requests it takes a month, and which system you use. I reply within one working day.",
    },
  },
});
