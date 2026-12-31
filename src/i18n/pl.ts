import type { Dictionary } from "./en";
import tools from "./tools/pl";

const pl: Dictionary = {
  meta: {
    homeTitle: "Automatyzacja leadów, CRM i wsparcia B2B | TascaLab",
    homeDescription:
      "Automatyzacja leadów i integracja CRM dla zespołów B2B: scoring leadów AI, HubSpot i Attio, plus automatyzacja wsparcia. Stałe ceny, darmowy Health Check.",
  },
  nav: {
    services: "Co robię",
    whyMe: "Dlaczego ja?",
    pricing: "Ceny",
    reviews: "Opinie",
    faq: "FAQ",
    blog: "Blog",
    cta: "Bezpłatny Health Check",
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
    language: "Język",
    logoAlt: "Logo TascaLab",
    skipToContent: "Przejdź do treści",
  },
  hero: {
    titleBefore: "Odpowiedzi, rozmowy i spotkania sprzedażowe ",
    titleHighlight: "zapisywane za Ciebie w HubSpot lub Attio",
    titleAfter: "",
    sectors: "Najczęściej pracuję z zespołami sprzedaży B2B, e-commerce i operacjami fulfilmentu.",
    intro: "Automatyzuję leady, CRM i obsługę klienta dla małych zespołów B2B. Stała cena od {price}, płatna jednorazowo.",
    callNote: "Bezpłatny Health Check: 30-minutowa rozmowa ze mną, a potem pisemny raport.",
    ctaBook: "Umów bezpłatny Health Check",
    ctaUpwork: "Opinie na Upwork",
    highlights: ["Działa z Twoim obecnym CRM-em lub helpdeskiem", "Wdrożenie w 1–3 tygodnie", "30 dni bezpłatnych poprawek"],
    integratesWith: "Integruje się z",
  },
  recentWork: {
    title: "Ostatnie realizacje",
    situationLabel: "Sytuacja",
    changeLabel: "Co się zmieniło",
    resultLabel: "Efekt",
    guide: "Przeczytaj poradnik",
    cases: [
      {
        title: "Obsługa odpowiedzi z kampanii outreach",
        situation: "Zespół sprzedaży B2B ręcznie przenosił odpowiedzi z kampanii outreach do CRM.",
        change:
          "Teraz AI klasyfikuje każdą odpowiedź z Lemlist i zapisuje ją przy właściwym dealu w HubSpot i Attio, z powiadomieniami na Slacku.",
        result: "Odpowiedzi nie są już wpisywane ręcznie.",
      },
      {
        title: "Scoring odwiedzających stronę",
        situation: "Firma nie wiedziała, którzy odwiedzający jej stronę naprawdę się liczą.",
        change:
          "Każda zidentyfikowana firma jest teraz oceniana względem idealnego profilu klienta i zapisywana w HubSpot.",
        result: "Cotygodniowe podsumowanie, uszeregowane według wyniku.",
      },
      {
        title: "Migracja platformy automatyzacji",
        situation: "Platforma automatyzacji, z której korzystał zespół, ogłosiła zamknięcie.",
        change: "Ponad 20 produkcyjnych workflowów przeniesiono do n8n.",
        result: "Wszystko działało przed upływem terminu.",
      },
      {
        title: "Śledzenie zamówień w centrum fulfilment",
        situation: "Centrum fulfilment ręcznie śledziło przepływ zamówień i nim zarządzało, angażując 5 osób.",
        change:
          "Teraz backend w n8n pobiera dane z ChannelDock do Supabase, a dashboard pokazuje je dla każdego sprzedawcy i każdego pracownika magazynu.",
        result: "Przepływem zamówień zarządza 1 osoba zamiast 5.",
      },
    ],
  },
  services: {
    title: "Usługi automatyzacji leadów, CRM i obsługi klienta",
    details: "Co obejmuje i ile kosztuje",
    guides: "Poradniki",
    items: [
      {
        title: "Automatyzacja leadów",
        description:
          "Twoje leady od odwiedzających stronę, z formularzy i odpowiedzi na kampanie outreachowe są klasyfikowane przez AI, oceniane względem Twojego profilu idealnego klienta i zapisywane w Twoim CRM z powiadomieniami dla zespołu.",
      },
      {
        title: "Integracja i automatyzacja CRM",
        description:
          "Twój CRM (HubSpot, Attio) połączony z narzędziami do outreachu, telefonii i wzbogacania danych. Odpowiedzi, rozmowy i transkrypcje automatycznie zapisywane przy właściwym dealu, a także migracje workflow między platformami.",
      },
      {
        title: "Automatyzacja obsługi klienta",
        description:
          "Automatyzacja obsługi klienta w Twoim helpdesku (Zendesk, Freshdesk, Jira): boty czatowe i głosowe, routing i kategoryzacja zgłoszeń oraz automatyczne raporty.",
      },
    ],
  },
  process: {
    title: "Od pierwszej rozmowy do działającej automatyzacji",
    intro:
      "Po umówieniu Health Check: 30-minutowa rozmowa, a potem pisemny raport z rekomendacjami i stałą ceną – bez zobowiązań.",
    steps: [
      {
        title: "Bezpłatny Health Check",
        description: "30-minutowa rozmowa o Twojej konfiguracji i o tym, gdzie automatyzacja mogłaby pomóc.",
      },
      {
        title: "Pisemny raport",
        description: "2–3 rekomendacje, dopasowany pakiet i jego stała cena.",
      },
      {
        title: "Uzgodniona stała cena",
        description: "Ustalona przed rozpoczęciem jakichkolwiek prac. Płatna jednorazowo, bez abonamentu.",
      },
      {
        title: "Realizacja w 1–3 tygodnie",
        description: "Działa w Twoim CRM-ie lub helpdesku, na Twoich własnych kontach.",
      },
      {
        title: "30 dni bezpłatnych poprawek",
        description: "Jeśli w ciągu 30 dni od uruchomienia zepsuje się coś, co zbudowałem, naprawię to bezpłatnie.",
      },
    ],
  },
  fit: {
    title: "Dla kogo jest ta automatyzacja",
    intro: "Zazwyczaj małe zespoły B2B z powtarzalną pracą w codziennych narzędziach.",
    goodTitle: "To dla Ciebie",
    notTitle: "To nie dla Ciebie",
    good: [
      "Codzienna, powtarzalna praca w sprzedaży lub obsłudze klienta",
      "Korzystasz z HubSpot, Attio, Zendesk, Freshdesk lub podobnego narzędzia",
      "Leady, odpowiedzi lub raporty wciąż obsługiwane ręcznie",
      "Narzędzia, które ze sobą nie współpracują",
    ],
    not: [
      "Potrzebujesz pełnoetatowego kierownika obsługi klienta",
      "Chcesz wymienić cały zestaw narzędzi",
      "Oczekujesz, że AI zastąpi Twój zespół",
    ],
  },
  whyMe: {
    title: "Zbudowane i wspierane przez jedną osobę",
    role: "Specjalista ds. automatyzacji AI",
    more: "Więcej o mnie",
    items: [
      {
        title: "Sam wykonywałem tę pracę ręcznie",
        description: "Pracowałem w obsłudze klienta: obsługiwałem zgłoszenia i ręcznie przygotowywałem raporty, więc wiem, co spowalnia zespoły.",
      },
      {
        title: "Zbudowane, by działać",
        description: "Obsługa błędów, testy przypadków brzegowych i monitoring w każdym wdrożeniu.",
      },
      {
        title: "Wszystko należy do Ciebie",
        description: "Pełna dokumentacja i przekazanie. Nic Cię ze mną nie wiąże.",
      },
      {
        title: "Mówię wprost",
        description: "Jeśli czegoś nie warto automatyzować, powiem Ci o tym.",
      },
    ],
  },
  pricing: {
    title: "Pakiety automatyzacji w stałych cenach",
    intro: "Jedna cena, płatna jednorazowo. Bez abonamentu.",
    oneTimeFee: "jednorazowo",
    cta: "Zapytaj o to podczas Health Check",
    from: "od {price}",
    delivery: "Czas realizacji",
    deliveryTime: "1–3 tygodnie",
    included: "Co obejmuje pakiet",
    groups: {
      leads: "Automatyzacja leadów i CRM",
      support: "Automatyzacja wsparcia",
      custom: "Rozwiązania na miarę",
    },
    running: "Miesięczne koszty bieżące",
    showRunning: "Pokaż miesięczne koszty bieżące",
    hideRunning: "Ukryj miesięczne koszty bieżące",
    runningNote: "Naliczane przez dostawców narzędzi. Nie są wliczone w cenę pakietu.",
    estimate: "Oszacuj swoje koszty za pomocą moich bezpłatnych kalkulatorów:",
    // Same order as PACKAGES in src/lib/pricing.ts. Names stay in English in every language.
    plans: [
      {
        name: "Starter Chat Bot",
        description: "Odpowiada na częste pytania w 1–2 kanałach, a resztę przekazuje Twojemu zespołowi.",
        included: [
          "1–2 kanały: strona internetowa, WhatsApp, Telegram, Messenger lub Instagram",
          "Odpowiada na FAQ i zbiera dane klienta",
          "Resztę przekazuje Twojemu zespołowi",
        ],
        running: [
          "Korzystanie z AI, rozliczane za tokeny przez Twojego dostawcę AI, np. Claude Haiku 5.5 od 0,10 / 0,50 USD za milion tokenów wejściowych / wyjściowych*",
          "Platforma automatyzacji: n8n na własnym serwerze (oprogramowanie bezpłatne; płacisz za serwer), n8n Cloud od 20 EUR miesięcznie lub Make od 9 USD miesięcznie (w obu przypadkach przy rozliczeniu rocznym)",
          "Tylko WhatsApp: od 1 października 2026 r. 1000 bezpłatnych wiadomości serwisowych miesięcznie dla każdego numeru firmowego, potem stawka Meta za wiadomość",
        ],
      },
      {
        name: "Voice Bot",
        description: "Odbiera połączenia przychodzące, wstępnie je kwalifikuje i przekazuje Twojemu zespołowi.",
        included: [
          "Odbiera połączenia przychodzące",
          "Wstępna kwalifikacja i sprawne przekazanie Twojemu zespołowi",
          "Połączenie z Twoim helpdeskiem",
        ],
        running: [
          "Opłaty minutowe platformy głosowej, np. Retell AI od 0,07 USD za minutę, plus model AI i linia telefoniczna",
          "Numer telefonu od Twojego operatora telefonii",
        ],
      },
      {
        name: "Standard Chat Bot",
        description: "Prowadzi bardziej złożone rozmowy w 3–5 kanałach.",
        included: [
          "3–5 kanałów",
          "Wieloetapowe rozmowy",
          "Przekazanie Twojemu zespołowi, połączenie z Twoim helpdeskiem",
        ],
        running: [
          "Korzystanie z AI, rozliczane za tokeny przez Twojego dostawcę AI, np. Claude Haiku 5.5 od 0,10 / 0,50 USD za milion tokenów wejściowych / wyjściowych*",
          "Platforma automatyzacji: n8n na własnym serwerze (oprogramowanie bezpłatne; płacisz za serwer), n8n Cloud od 20 EUR miesięcznie lub Make od 9 USD miesięcznie (w obu przypadkach przy rozliczeniu rocznym)",
          "Tylko WhatsApp: od 1 października 2026 r. 1000 bezpłatnych wiadomości serwisowych miesięcznie dla każdego numeru firmowego, potem stawka Meta za wiadomość",
        ],
      },
      {
        name: "Ticket Routing & Categorization",
        description: "Każde zgłoszenie tagowane, priorytetyzowane i przypisywane w chwili, gdy wpływa.",
        included: [
          "AI klasyfikuje każde nowe zgłoszenie według tematu i pilności",
          "Nadaje tagi i priorytet, przypisuje do właściwej grupy",
          "Zendesk, Freshdesk lub Jira Service Management",
        ],
        running: [
          "Klasyfikacja AI, rozliczana za tokeny przez Twojego dostawcę AI, np. Claude Haiku 5.5 od 0,10 / 0,50 USD za milion tokenów wejściowych / wyjściowych*",
          "Platforma automatyzacji: n8n na własnym serwerze (oprogramowanie bezpłatne; płacisz za serwer), n8n Cloud od 20 EUR miesięcznie lub Make od 9 USD miesięcznie (w obu przypadkach przy rozliczeniu rocznym)",
        ],
      },
      {
        name: "Automated Reports",
        description: "Raporty, które Twój zespół przygotowuje ręcznie, wysyłane automatycznie.",
        included: [
          "Kluczowe wskaźniki obsługi klienta z Twojego helpdesku",
          "Wysyłane według harmonogramu e-mailem lub na Slacka",
        ],
        running: [
          "Platforma automatyzacji: n8n na własnym serwerze (oprogramowanie bezpłatne; płacisz za serwer), n8n Cloud od 20 EUR miesięcznie lub Make od 9 USD miesięcznie (w obu przypadkach przy rozliczeniu rocznym)",
          "Bez opłat za AI, chyba że chcesz podsumowań pisanych przez AI",
        ],
      },
      {
        name: "Custom Automation",
        description: "Zbudowana wokół Twoich procesów, narzędzi i wymagań.",
        included: [
          "Zakres ustalamy podczas bezpłatnego Health Check",
          "Stała cena uzgodniona przed rozpoczęciem prac",
          "Dowolne narzędzie z API lub webhookami",
        ],
        running: ["Zależą od użytych narzędzi; szacunek znajdziesz w raporcie Health Check"],
      },
      {
        name: "Lead Capture & Scoring",
        description: "Leady z jednego źródła klasyfikowane i oceniane przez AI, zapisywane w Twoim CRM.",
        included: [
          "Leady z jednego źródła, klasyfikowane i oceniane przez AI",
          "Zapisywane w Twoim CRM",
          "Powiadomienia na e-mail lub Slack",
        ],
        running: [
          "Korzystanie z AI, rozliczane za tokeny przez Twojego dostawcę AI, np. Claude Haiku 5.5 od 0,10 / 0,50 USD za milion tokenów wejściowych / wyjściowych*",
          "Platforma automatyzacji: n8n na własnym serwerze (oprogramowanie bezpłatne; płacisz za serwer), n8n Cloud od 20 EUR miesięcznie lub Make od 9 USD miesięcznie (w obu przypadkach przy rozliczeniu rocznym)",
        ],
      },
      {
        name: "CRM Integration",
        description: "Dwa narzędzia połączone z Twoim CRM, aktywność zapisywana przy właściwych rekordach.",
        included: [
          "Dwa narzędzia połączone z Twoim CRM",
          "Odpowiedzi i aktywność zapisywane we właściwych rekordach",
          "Obsługa błędów i powiadomienia",
        ],
        running: [
          "Platforma automatyzacji: n8n na własnym serwerze (oprogramowanie bezpłatne; płacisz za serwer), n8n Cloud od 20 EUR miesięcznie lub Make od 9 USD miesięcznie (w obu przypadkach przy rozliczeniu rocznym)",
        ],
      },
      {
        name: "Support Automation",
        description: "Powtarzalna część Twojego wsparcia, zautomatyzowana i połączona z Twoim helpdeskiem.",
        included: [
          "Boty czatowe i głosowe odpowiadające na częste pytania i telefony",
          "Zgłoszenia automatycznie kierowane, tagowane i priorytetyzowane",
          "Raporty wysyłane e-mailem lub na Slacka według harmonogramu",
          "Połączone z Zendesk, Freshdesk lub Jira",
        ],
        running: [
          "Korzystanie z AI, rozliczane za tokeny przez Twojego dostawcę AI, np. Claude Haiku 5.5 od 0,10 / 0,50 USD za milion tokenów wejściowych / wyjściowych*",
          "Platforma automatyzacji: n8n na własnym serwerze (oprogramowanie bezpłatne; płacisz za serwer), n8n Cloud od 20 EUR miesięcznie lub Make od 9 USD miesięcznie (w obu przypadkach przy rozliczeniu rocznym)",
          "Tylko boty głosowe: opłaty minutowe platformy głosowej, np. Retell AI od 0,07 USD za minutę, plus model AI i linia telefoniczna",
        ],
      },
    ],
    footnote:
      "* Ceny katalogowe Anthropic (październik 2026) dla promptów do 100 000 tokenów; dłuższe prompty kosztują 0,50 / 2,50 USD. Inni dostawcy i modele mają inne ceny, a dostawcy mogą zmieniać swoje cenniki.",
    allPackages: "W każdym pakiecie: 30 dni bezpłatnych poprawek i pełna dokumentacja.",
    healthCheck: {
      title: "Bezpłatny Health Check",
      text: "30-minutowa rozmowa, a potem pisemny raport: co zautomatyzować najpierw, który pakiet pasuje i ile kosztuje.",
      cta: "Umów swój Health Check",
      price: "Bezpłatnie",
    },
  },
  data: {
    title: "Twoje dane i RODO",
    intro: "Ty decydujesz, gdzie działa Twoja automatyzacja.",
    options: [
      {
        title: "Na Twoich własnych kontach (domyślnie)",
        points: [
          "Działa na Twoich własnych kontach CRM, helpdesku, automatyzacji i AI",
          "Dane klientów zostają w systemach, które kontrolujesz",
          "Wszystko należy do Ciebie, a Ty kontrolujesz mój dostęp",
        ],
      },
      {
        title: "Hostowane przeze mnie, na podstawie umowy powierzenia (DPA)",
        points: [
          "Umowa powierzenia przetwarzania danych (art. 28 RODO) podpisana przed przetworzeniem jakichkolwiek danych osobowych",
          "Podmioty podprzetwarzające tylko za Twoją pisemną zgodą",
          "Po zakończeniu umowy dane są usuwane lub zwracane – Ty wybierasz",
        ],
      },
    ],
    note: "To opis tego, jak organizowane są projekty. Nie stanowi porady prawnej.",
  },
  reviews: {
    title: "Zweryfikowane opinie na Upwork",
    intro: "Z opłaconych zleceń na Upwork.",
    quoted: "Opinie cytowane dosłownie z mojego profilu na Upwork.",
    verify: "Sprawdź na Upwork",
    stars: "{rating} na 5 gwiazdek",
  },
  faq: {
    title: "Najczęściej zadawane pytania",
    items: [
      {
        q: "Czy muszę zmieniać CRM lub narzędzia do obsługi klienta?",
        a: "Nie. Pracuję z tym, czego już używasz – HubSpot, Attio, Zendesk, Freshdesk, Jira, Slack, narzędzia wewnętrzne. Celem jest połączenie i usprawnienie tego, co masz, a nie zastąpienie tego.",
      },
      {
        q: "Co, jeśli po uruchomieniu coś przestanie działać?",
        a: "Każdy projekt obejmuje 30 dni bezpłatnych poprawek. Jeśli w ciągu 30 dni od uruchomienia zepsuje się coś, co zbudowałem, naprawię to bezpłatnie. Buduję na standardowych integracjach – API, webhookach, Make/n8n – a nie na kruchych, doraźnych obejściach, które działają tylko w jednym środowisku.",
      },
      {
        q: "Czy mój zespół będzie mógł to utrzymywać, gdy skończysz?",
        a: "Tak. Wszystko jasno dokumentuję – logikę, przepływ, przypadki brzegowe. Nic Cię ze mną nie wiąże. Dalsze wsparcie jest dostępne, ale opcjonalne.",
      },
      {
        q: "Czy możesz zintegrować konkretne narzędzie?",
        a: "Jeśli ma API lub obsługuje webhooki – niemal na pewno. Wspomnij o nim podczas rozmowy Health Check, a potwierdzę.",
      },
      {
        q: "Jak właściwie wygląda bezpłatny Health Check?",
        a: "To 30-minutowa rozmowa o Twojej obecnej konfiguracji, o tym, gdzie coś zgrzyta, i o tym, gdzie automatyzacja naprawdę coś zmieni. Potem dostajesz pisemny raport z 2–3 konkretnymi rekomendacjami, dopasowanym pakietem i stałą ceną oraz szacowanymi miesięcznymi kosztami bieżącymi. Bez prezentacji sprzedażowej. Bez presji.",
      },
      {
        q: "Ile trwa typowy projekt?",
        a: "Większość wdrożeń trwa 1–3 tygodnie, zależnie od złożoności i tego, jak szybko uzgodnimy wymagania. Na starcie podam Ci realistyczny harmonogram – a nie optymistyczny.",
      },
    ],
  },
  contact: {
    title: "Zamów bezpłatny Health Check",
    intro: "30-minutowa rozmowa, a potem pisemny raport.",
    cta: "Umów bezpłatny Health Check",
    email: "E-mail",
    upwork: "Opinie na Upwork",
  },
  footer: {
    blogNav: "Blog",
    allPosts: "Wszystkie artykuły",
    upworkReviews: "Opinie na Upwork",
    privacy: "Polityka prywatności",
    terms: "Regulamin",
    services: "Usługi",
    about: "O mnie",
  },
  // About page and service pages (their text is in src/content/site/)
  site: {
    packagesTitle: "Pakiet i cena",
    guidesTitle: "Poradniki na ten temat",
    otherServices: "Inne usługi",
    servicesTitle: "Usługi i ceny",
  },
  categories: {
    services: { label: "Usługi", blurb: "Co powstaje: boty, routing i raportowanie." },
    helpdesks: { label: "Według helpdesku", blurb: "Automatyzacja w narzędziach, których Twój zespół już używa." },
    channels: { label: "Według kanału", blurb: "Boty obsługi klienta tam, skąd piszą Twoi klienci." },
    basics: { label: "Podstawy", blurb: "Definicje, wskaźniki i zasady przekazywania rozmów." },
    guides: { label: "Poradniki i zgodność", blurb: "Porównania narzędzi i przepisy UE dotyczące botów obsługi klienta." },
    crm: { label: "Automatyzacja leadów i CRM", blurb: "Workflowy, webhooki i API w Attio i HubSpot." },
  },
  cookie: {
    text: "Używam plików cookie do analityki i pomiaru reklam, aby zrozumieć, jak odwiedzający znajdują tę stronę i z niej korzystają.",
    privacy: "Polityka prywatności",
    label: "Zgoda na pliki cookie",
    decline: "Odrzuć",
    accept: "Akceptuj",
  },
  booking: {
    title: "Umów bezpłatny Health Check",
    description: "30-minutowa rozmowa ze mną, Romanem, a potem pisemny raport. Bez zobowiązań, bez nachalnej sprzedaży.",
    about: "Temat: {topic}",
    close: "Zamknij",
    fullName: "Imię i nazwisko",
    fullNamePlaceholder: "Twoje imię i nazwisko",
    email: "Służbowy e-mail",
    emailPlaceholder: "imie@example.com",
    company: "Nazwa firmy",
    companyPlaceholder: "Twoja firma",
    meetingMethod: "Preferowana forma spotkania",
    methodPhone: "Telefon",
    phone: "Numer telefonu",
    phonePlaceholder: "Numer bez kierunkowego kraju",
    searchCountry: "Szukaj kraju lub kodu...",
    noCountry: "Nie znaleziono kraju.",
    telegram: "Link lub nazwa użytkownika (Telegram)",
    telegramPlaceholder: "https://t.me/uzytkownik lub @uzytkownik",
    submitCalendar: "Przejdź do kalendarza",
    submitting: "Wysyłanie…",
    submit: "Umów bezpłatny Health Check",
    nextCalendar: "Następnie wybierzesz termin w moim kalendarzu.",
    nextContact: "Skontaktuję się z Tobą w ciągu 24 godzin, aby ustalić termin.",
    sendFailed: "Nie udało się wysłać zgłoszenia",
    networkError: "Spróbuj ponownie za chwilę lub skontaktuj się ze mną bezpośrednio:",
    sentTitle: "Zgłoszenie wysłane",
    sentCalendarTitle: "Prawie gotowe: wybierz termin",
    sentCalendar: "Teraz wybierz dogodny termin w moim kalendarzu.",
    openCalendar: "Otwórz mój kalendarz",
    sent: "Odezwę się w ciągu 24 godzin, aby ustalić termin.",
    errors: {
      nameRequired: "Imię i nazwisko są wymagane",
      nameShort: "Imię i nazwisko muszą mieć co najmniej 2 znaki",
      nameLong: "Imię i nazwisko muszą mieć mniej niż 50 znaków",
      nameChars: "Imię i nazwisko mogą zawierać tylko litery, spacje, kropki, łączniki i apostrofy",
      emailRequired: "Służbowy e-mail jest wymagany",
      emailInvalid: "Podaj prawidłowy adres e-mail",
      companyLength: "Nazwa firmy musi mieć od 2 do 50 znaków",
      phoneRequired: "Numer telefonu jest wymagany",
      phoneChars: "Używaj tylko cyfr, spacji, kropek, myślników i nawiasów",
      phoneDigits: "Numer telefonu musi mieć 6–15 cyfr",
      telegramRequired: "Podaj link lub nazwę użytkownika (Telegram)",
      telegramInvalid:
        "Podaj prawidłowy link (np. https://t.me/uzytkownik) lub nazwę użytkownika Telegram (np. @uzytkownik)",
    },
  },
  seo: {
    home: "Strona główna",
    byline: "Autor: Roman Zakharenko",
    factsChecked: "Fakty sprawdzone",
    translatedNote: "Przetłumaczone z angielskiego przy użyciu AI",
    readOriginal: "Przeczytaj oryginał",
    howIWrite: "Jak piszę poradniki",
    aboutAuthor: "O autorze",
    authorBio:
      "Prowadzę TascaLab sam: buduję i utrzymuję automatyzacje leadów, CRM i obsługi klienta dla małych zespołów B2B, w narzędziach, których już używają. Platformy automatyzacji, z którymi pracuję, to n8n (na własnym serwerze lub w chmurze) i Make. Sam pracowałem w obsłudze klienta: obsługiwałem zgłoszenia i ręcznie przygotowywałem raporty, więc wiem, które części dnia pracy zespołu powinna przejąć automatyzacja.",
    atAGlance: "W skrócie",
    faqTitle: "Najczęściej zadawane pytania",
    faqShort: "FAQ",
    ctaTitle: "Nie wiesz, co zautomatyzować najpierw?",
    ctaText:
      "Umów bezpłatny Health Check: 30-minutowa rozmowa i pisemny raport z 2–3 konkretnymi rekomendacjami, stałą ceną i szacowanymi kosztami bieżącymi. Bez nachalnej sprzedaży.",
    ctaBook: "Umów bezpłatny Health Check",
    ctaUpwork: "Opinie na Upwork",
    sources: "Źródła",
    onThisPage: "Na tej stronie",
    related: "Powiązane",
    readNext: "Czytaj dalej",
    ctaPackages: "Zobacz pakiety i ceny",
  },
  blog: {
    metaTitle: "Blog o automatyzacji obsługi klienta i CRM | TascaLab",
    metaDescription:
      "Poradniki: chatboty AI w obsłudze klienta, routing zgłoszeń, automatyzacja Zendesk, Freshdesk, Jira, HubSpot i Attio, boty WhatsApp i Telegram, SLA, prawo UE.",
    title: "Blog o automatyzacji obsługi klienta i CRM",
    readArticle: "Przeczytaj artykuł",
    all: "Wszystkie",
    minRead: "{n} min czytania",
    filterLabel: "Filtruj artykuły według tematu",
  },
  notFound: {
    title: "Nie znaleziono strony",
    text: "Ta strona nie istnieje lub została przeniesiona.",
    back: "Wróć na stronę główną",
  },
  tools,
};

export default pl;
