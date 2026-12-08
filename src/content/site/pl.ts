// About page and service pages, Polish. Mirrors ./en.ts exactly (see ./types.ts).
import type { SitePages } from "./types";

const pl: SitePages = {
  about: {
    navLabel: "O mnie",
    title: "Roman Zakharenko, specjalista ds. automatyzacji AI",
    description:
      "Roman Zakharenko sam prowadzi TascaLab: buduje i wspiera automatyzację leadów, CRM i obsługi klienta w stałej cenie dla małych zespołów B2B, w ich narzędziach.",
    eyebrow: "O mnie",
    h1: "O mnie: Roman Zakharenko",
    intro:
      "Jestem Roman Zakharenko, specjalista ds. automatyzacji AI. TascaLab to tylko ja: sam ustalam zakres, buduję i wspieram każdą automatyzację, w stałej cenie uzgodnionej przed rozpoczęciem prac. Najczęściej pracuję z zespołami sprzedaży B2B, e-commerce i operacjami fulfilmentu, łącząc CRM, helpdesk i narzędzia do outreachu, których już używają.",
    sections: [
      {
        heading: "Co buduję",
        blocks: [
          {
            type: "p",
            text: "Automatyzuję powtarzalną pracę związaną z leadami, rekordami w CRM i zgłoszeniami klientów w małych zespołach B2B:",
          },
          {
            type: "ul",
            items: [
              "Automatyzacja leadów: leady od odwiedzających stronę, z formularzy i z odpowiedzi na outreach są klasyfikowane przez AI, oceniane względem Twojego profilu idealnego klienta i zapisywane w Twoim CRM, z powiadomieniami dla zespołu.",
              "Integracja CRM: HubSpot lub Attio połączone z narzędziami do outreachu, telefonii i wzbogacania danych, tak aby odpowiedzi, rozmowy i transkrypcje trafiały do właściwego dealu.",
              "Automatyzacja obsługi klienta: boty czatowe i głosowe, routing i kategoryzacja zgłoszeń oraz automatyczne raporty, połączone z Zendesk, Freshdesk lub Jira.",
            ],
          },
          {
            type: "p",
            text: "Wszystko działa w narzędziach, których już używasz. Nie proszę nikogo o zmianę CRM-u ani helpdesku.",
          },
        ],
      },
      {
        heading: "Moje doświadczenie",
        blocks: [
          {
            type: "p",
            text: "Sam pracowałem w obsłudze klienta: obsługiwałem zgłoszenia i ręcznie przygotowywałem raporty, więc wiem, które części dnia pracy zespołu powinna przejąć automatyzacja, a które powinny zostać przy ludziach. To wpływa na to, jak buduję. Automatyzacja zajmuje się powtarzalną częścią, a resztę przekazuje Twojemu zespołowi; nie zastępuje zespołu.",
          },
        ],
      },
      {
        heading: "Ostatnie realizacje",
        blocks: [
          {
            type: "ul",
            items: [
              "Obsługa odpowiedzi z kampanii outreach: AI klasyfikuje każdą odpowiedź z lemlist i zapisuje ją przy właściwym dealu w HubSpot i Attio, z powiadomieniami na Slacku – dla zespołu sprzedaży B2B, który wcześniej przenosił odpowiedzi ręcznie.",
              "Scoring odwiedzających stronę: każda zidentyfikowana firma jest oceniana względem profilu idealnego klienta zleceniodawcy i zapisywana w HubSpot, a co tydzień przychodzi podsumowanie uszeregowane według wyniku.",
              "Migracja platformy automatyzacji: gdy platforma automatyzacji, z której korzystał zespół, ogłosiła zamknięcie, przeniosłem ponad 20 produkcyjnych workflowów do n8n. Wszystko działało przed upływem terminu.",
            ],
          },
        ],
      },
      {
        heading: "Narzędzia, z którymi pracuję",
        blocks: [
          {
            type: "ul",
            items: [
              "CRM i outreach: HubSpot, Attio, lemlist",
              "Helpdeski i czat zespołowy: Zendesk, Freshdesk, Jira Service Management, Intercom, Slack",
              "Platformy automatyzacji: n8n (na własnym serwerze lub w chmurze) i Make",
              "AI: modele językowe, takie jak Claude od Anthropic, do klasyfikacji, scoringu i odpowiedzi; Retell AI do botów głosowych",
              "Kanały komunikacji: WhatsApp, Telegram, Messenger i Instagram",
            ],
          },
        ],
      },
      {
        heading: "Jak pracuję",
        blocks: [
          {
            type: "ul",
            items: [
              "Stała cena, płatna jednorazowo. Cenę uzgadniamy po bezpłatnym Health Check, przed rozpoczęciem jakichkolwiek prac. Bez abonamentu.",
              "Twoje konta, Twoje dane. Domyślnie automatyzacja działa na Twoich własnych kontach CRM, helpdesku, platformy automatyzacji i AI, a wszystko należy do Ciebie.",
              "Pełna dokumentacja i przekazanie, aby Twój zespół mógł utrzymywać to, co zbuduję. Nic Cię ze mną nie wiąże.",
              "Mówię wprost. Jeśli czegoś nie warto automatyzować, powiem Ci o tym.",
              "30 dni wsparcia po uruchomieniu. Jeśli w tym czasie coś się zepsuje, naprawiam to.",
            ],
          },
        ],
      },
      {
        heading: "Jak piszę poradniki",
        anchor: "how-i-write-the-guides",
        blocks: [
          {
            type: "p",
            text: "Artykuły na tej stronie piszę dla zespołów, dla których buduję automatyzacje. Materiały zbieram i pierwsze wersje piszę z pomocą AI (Claude od Anthropic) na podstawie dokumentacji samych dostawców, a każdy poradnik czytam i zatwierdzam przed publikacją. Każdy fakt dotyczący dostawcy, ceny lub przepisu ma podane źródło, wymienione na końcu artykułu, a przy każdym artykule widnieje data ostatniego sprawdzenia faktów. Ceny i limity się zmieniają, dlatego sprawdzam je ponownie i zmieniam tę datę tylko wtedy, gdy rzeczywiście to zrobię. Wszystkie wersje językowe poza angielską, również ta, są tłumaczone z angielskiego przy użyciu AI, a każdy przetłumaczony poradnik zawiera link do angielskiego oryginału.",
          },
        ],
      },
      {
        heading: "Opinie, które możesz sprawdzić",
        blocks: [
          {
            type: "p",
            text: "Klienci, którzy zatrudnili mnie przez Upwork, zostawili tam opinie. Cytuję je dosłownie na stronie głównej i linkuję do mojego profilu na Upwork, więc możesz je sprawdzić samodzielnie.",
          },
        ],
      },
    ],
  },
  services: {
    lead: {
      navLabel: "Automatyzacja leadów",
      title: "Scoring leadów AI i automatyzacja leadów w HubSpot i Attio",
      description:
        "Automatyzacja leadów w stałej cenie dla małych zespołów B2B: AI klasyfikuje i ocenia leady ze strony, formularzy lub lemlist i zapisuje je w HubSpot lub Attio.",
      eyebrow: "Automatyzacja leadów",
      h1: "Automatyzacja leadów i scoring leadów AI dla HubSpot i Attio",
      intro:
        "Buduję automatyzację leadów, która pobiera leady z jednego źródła, np. od odwiedzających stronę, z formularza lub z odpowiedzi na outreach, zleca AI klasyfikację i ocenę każdego z nich względem Twojego profilu idealnego klienta, a wynik zapisuje w HubSpot lub Attio z powiadomieniem dla Twojego zespołu. Pakiet Lead Capture & Scoring to wdrożenie w stałej cenie ({{price:leadScoring}}, płatność jednorazowa), realizowane w 1–3 tygodnie.",
      sections: [
        {
          heading: "Co zostaje zautomatyzowane",
          blocks: [
            {
              type: "ul",
              items: [
                "Nowe leady z jednego źródła: odwiedzający stronę zidentyfikowani na poziomie firmy, formularz albo odpowiedzi na Twoje kampanie outreachowe.",
                "Klasyfikacja AI, dzięki której każda odpowiedź dostaje etykietę tego samego rodzaju: zainteresowany, nie teraz, niewłaściwa osoba.",
                "Ocena dopasowania do Twojego profilu idealnego klienta: branża, wielkość firmy, kraj, rola lub narzędzia, z których firma korzysta.",
                "Lead, jego etykieta i wynik zapisane we właściwym rekordzie w HubSpot lub Attio.",
                "Powiadomienia e-mailem lub na Slacku, aby właściwa osoba odezwała się, póki lead jest ciepły.",
              ],
            },
          ],
        },
        {
          heading: "Jak działa scoring leadów AI?",
          blocks: [
            {
              type: "p",
              text: "Wynik leada (lead score) łączy sygnały dopasowania, czyli to, kim jest lead w porównaniu z Twoim profilem idealnego klienta, oraz sygnały zaangażowania, czyli to, co lead robi: odpowiedzi, wizyty, umówione spotkania. HubSpot ma własne narzędzie lead scoringu w planach Marketing Hub lub Sales Hub Professional i Enterprise. Attio nie ma dedykowanego narzędzia do scoringu, ale wynik może przechowywać atrybut liczbowy wypełniany przez workflow lub API, a w niektórych planach atrybut formuły.",
            },
            {
              type: "p",
              text: "Gdy liczące się sygnały znajdują się poza CRM-em, np. odpowiedź na outreach lub rekord wzbogacania danych, obliczam wynik w automatyzacji i zapisuję go z powrotem w CRM przez API. Model językowy czyta odpowiedź lub rekord i nadaje mu etykietę; zasady wyliczania wyniku są Twoje, spisane przed wdrożeniem.",
            },
          ],
        },
        {
          heading: "Czego potrzebujesz przed startem",
          blocks: [
            {
              type: "ul",
              items: [
                "Dostępu administratora do Twojego CRM-u (HubSpot lub Attio) i do źródła leadów, np. lemlist lub narzędzia do formularzy.",
                "Profilu idealnego klienta opisanego prostymi słowami: komu sprzedajesz, a komu nie.",
                "Miejsca na powiadomienia: kanału na Slacku lub adresu e-mail.",
                "Kont u dostawcy AI i na platformie automatyzacji (n8n lub Make) założonych na Twoją firmę, aby cała konfiguracja należała do Ciebie.",
              ],
            },
          ],
        },
        {
          heading: "Ile kosztuje utrzymanie",
          blocks: [
            {
              type: "p",
              text: "Wdrożenie opłacasz jednorazowo. Koszty bieżące naliczają dostawcy narzędzi, nie ja: korzystanie z AI, rozliczane za tokeny przez Twojego dostawcę AI, oraz platforma automatyzacji – n8n na własnym serwerze (oprogramowanie bezpłatne; płacisz za serwer), n8n Cloud od 20 EUR miesięcznie lub Make od 9 USD miesięcznie (w obu przypadkach przy rozliczeniu rocznym). Raport z Health Check szacuje je dla Twojego wolumenu.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Czy potrzebuję płatnego narzędzia lead scoringu HubSpot?",
          a: "Niekoniecznie. Własne narzędzie lead scoringu HubSpot wymaga planu Marketing Hub lub Sales Hub Professional albo Enterprise. Wynik obliczony poza HubSpotem można zamiast tego zapisać przez API we właściwości kontaktu lub firmy; podczas Health Check sprawdzamy, na co pozwala Twój plan.",
        },
        {
          q: "Czy to działa z Attio?",
          a: "Tak. Attio nie ma dedykowanego narzędzia do scoringu, więc wynik trafia do atrybutu liczbowego, zapisywanego przez workflow lub przez API. W planach Pro, Enterprise i Ultra atrybut formuły może też automatycznie sumować punkty.",
        },
        {
          q: "Jakie źródła leadów możesz podłączyć?",
          a: "Jedno źródło na pakiet Lead Capture & Scoring, np. zidentyfikowani odwiedzający stronę, formularz albo odpowiedzi na kampanie w lemlist. Niemal na pewno da się podłączyć każde narzędzie z API lub webhookami; Twoje potwierdzę podczas Health Check.",
        },
        {
          q: "Co dzieje się z danymi osobowymi w leadach i odpowiedziach?",
          a: "Domyślnie wszystko działa na Twoich własnych kontach CRM, automatyzacji i AI, więc dane zostają w systemach, które kontrolujesz. Jeśli hostuję część automatyzacji, przed przetworzeniem jakichkolwiek danych osobowych podpisujemy umowę powierzenia przetwarzania danych (art. 28 RODO).",
        },
      ],
    },
    crm: {
      navLabel: "Automatyzacja CRM",
      title: "Automatyzacja CRM i integracje dla HubSpot i Attio",
      description:
        "Integracja CRM dla małych zespołów B2B w stałej cenie: HubSpot lub Attio z outreachem, telefonią i wzbogacaniem danych; aktywność trafia do właściwego dealu.",
      eyebrow: "Integracja i automatyzacja CRM",
      h1: "Automatyzacja i integracje CRM w HubSpot i Attio",
      intro:
        "Łączę Twój CRM, HubSpot lub Attio, z narzędziami wokół niego: outreachem, telefonią i wzbogacaniem danych. Odpowiedzi, rozmowy i transkrypcje są automatycznie zapisywane przy właściwych rekordach, z obsługą błędów i powiadomieniami. Pakiet CRM Integration łączy dwa narzędzia za {{price:crmIntegration}}, płatne jednorazowo; większe zlecenia, np. przeniesienie workflowów między platformami automatyzacji, realizuję jako projekt Custom Automation.",
      sections: [
        {
          heading: "Co zostaje zautomatyzowane",
          blocks: [
            {
              type: "ul",
              items: [
                "Odpowiedzi na outreach, np. z lemlist, zapisywane przy właściwym kontakcie i dealu.",
                "Rozmowy i transkrypcje z Twojego narzędzia do telefonii dołączane do dealu, do którego należą.",
                "Dane ze wzbogacania zapisywane w rekordach firm i kontaktów.",
                "Etapy i właściwości dealów aktualizowane, gdy coś wydarzy się w innym narzędziu.",
                "Migracje workflowów między platformami automatyzacji, np. do n8n.",
              ],
            },
          ],
        },
        {
          heading: "HubSpot czy Attio: co zmienia się we wdrożeniu?",
          blocks: [
            {
              type: "p",
              text: "Oba CRM-y mają API i webhooki, więc schemat jest ten sam: zdarzenie w jednym narzędziu uruchamia workflow, który znajduje właściwy rekord i zapisuje w nim dane. Różnią się szczegóły. To, z których workflowów HubSpot możesz korzystać, zależy od Twoich hubów i ich edycji, a Attio rozlicza swoje workflowy w kredytach. Gdy logika wymaga więcej, niż pozwalają wbudowane workflowy CRM-u, buduję integrację w n8n lub Make.",
            },
          ],
        },
        {
          heading: "Dlaczego integracje się psują i jak je buduję",
          blocks: [
            {
              type: "p",
              text: "Większość zepsutych integracji psuje się po cichu: webhook przestaje się uruchamiać, token wygasa albo rekordu nie da się dopasować, a luka często pozostaje niezauważona. Każde wdrożenie obejmuje obsługę błędów i powiadomienia, aby awaria trafiła do człowieka, a do tego testy przypadków brzegowych przed uruchomieniem i dokumentację, z której Twój zespół może korzystać.",
            },
          ],
        },
        {
          heading: "Ile kosztuje utrzymanie",
          blocks: [
            {
              type: "p",
              text: "Wdrożenie opłacasz jednorazowo. Koszty bieżące to koszty Twojej platformy automatyzacji: n8n na własnym serwerze (oprogramowanie bezpłatne; płacisz za serwer), n8n Cloud od 20 EUR miesięcznie lub Make od 9 USD miesięcznie (w obu przypadkach przy rozliczeniu rocznym). Nie ma opłat za AI, chyba że integracja używa AI do klasyfikowania lub podsumowywania tekstu.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Jakie narzędzia możesz połączyć z HubSpot lub Attio?",
          a: "Każde narzędzie z API lub webhookami, a to obejmuje większość narzędzi do outreachu, telefonii i wzbogacania danych. Przynieś listę na Health Check, a potwierdzę każde z nich.",
        },
        {
          q: "Czy muszę zmieniać CRM?",
          a: "Nie. Pracuję z CRM-em, którego już używasz. Jeśli wybierasz między HubSpot a Attio, dobrym punktem wyjścia jest moje porównanie ich workflowów, limitów, API i webhooków.",
        },
        {
          q: "Czy możesz przenieść nasze workflowy z Zapiera lub Make do n8n?",
          a: "Tak. Migracje realizuję jako Custom Automation ({{price:custom}}, stała cena), bo zakres pracy zależy od liczby Twoich workflowów. W jednym z ostatnich projektów przeniosłem ponad 20 produkcyjnych workflowów do n8n, zanim stara platforma została zamknięta.",
        },
        {
          q: "Do kogo należy integracja po zakończeniu prac?",
          a: "Do Ciebie. Działa na Twoich własnych kontach, z pełną dokumentacją i przekazaniem, a po uruchomieniu masz 30 dni wsparcia.",
        },
      ],
    },
    support: {
      navLabel: "Automatyzacja obsługi klienta",
      title: "Automatyzacja obsługi klienta: Zendesk, Freshdesk, Jira",
      description:
        "Automatyzacja obsługi klienta w stałej cenie: chatboty i voiceboty AI, routing zgłoszeń i automatyczne raporty, połączone z Zendesk, Freshdesk lub Jira.",
      eyebrow: "Automatyzacja obsługi klienta",
      h1: "Automatyzacja obsługi klienta w Zendesk, Freshdesk i Jira",
      intro:
        "Automatyzuję powtarzalną część obsługi klienta: boty czatowe i głosowe, które odpowiadają na częste pytania i telefony, zgłoszenia kierowane, tagowane i priorytetyzowane w chwili, gdy wpływają, oraz raporty wysyłane według harmonogramu – wszystko połączone z Twoim helpdeskiem. Pakiet Support Automation kosztuje {{price:supportAutomation}} (płatność jednorazowa), zależnie od tego, co obejmuje.",
      sections: [
        {
          heading: "Co zostaje zautomatyzowane",
          blocks: [
            {
              type: "ul",
              items: [
                "Chatboty na Twojej stronie, w WhatsAppie, Telegramie, Messengerze lub na Instagramie, które odpowiadają na częste pytania, zbierają dane klienta i przekazują resztę Twojemu zespołowi.",
                "Boty głosowe, które odbierają połączenia przychodzące, wstępnie je kwalifikują i sprawnie przekazują Twojemu zespołowi.",
                "Routing zgłoszeń: AI sortuje każde nowe zgłoszenie według tematu i pilności, nadaje tagi i priorytet oraz przypisuje je do właściwej grupy.",
                "Automatyczne raporty: wskaźniki obsługi klienta, które Twój zespół przygotowuje ręcznie, wysyłane e-mailem lub na Slacka według harmonogramu.",
              ],
            },
          ],
        },
        {
          heading: "Co powinno zostać w rękach ludzi?",
          blocks: [
            {
              type: "p",
              text: "Automatyzacja przejmuje powtarzalną część, a ludzie zajmują się resztą. Złożone, pilne lub delikatne sprawy trafiają do Twojego zespołu razem z informacjami, które bot już zebrał, więc klient nie musi się powtarzać. Zasady przekazania uzgadniamy, zanim cokolwiek zostanie uruchomione.",
            },
          ],
        },
        {
          heading: "Jakie helpdeski i kanały?",
          blocks: [
            {
              type: "p",
              text: "Buduję w Zendesk, Freshdesk i Jira Service Management, a inne helpdeski łączę, jeśli mają API lub webhooki. Slack obsługuje wewnętrzne powiadomienia i eskalacje. Boty działają na Twojej stronie oraz w WhatsAppie, Telegramie, Messengerze lub na Instagramie.",
            },
          ],
        },
        {
          heading: "Ile kosztuje utrzymanie",
          blocks: [
            {
              type: "ul",
              items: [
                "Korzystanie z AI, rozliczane za tokeny przez Twojego dostawcę AI, np. Claude Haiku 5.5 od 0,10 / 0,50 USD za milion tokenów wejściowych / wyjściowych (ceny katalogowe Anthropic, październik 2026).",
                "Platforma automatyzacji: n8n na własnym serwerze (oprogramowanie bezpłatne; płacisz za serwer), n8n Cloud od 20 EUR miesięcznie lub Make od 9 USD miesięcznie (w obu przypadkach przy rozliczeniu rocznym).",
                "Tylko boty głosowe: opłaty minutowe platformy głosowej, np. Retell AI od 0,07 USD za minutę, plus model AI i linia telefoniczna.",
                "Tylko WhatsApp: od 1 października 2026 r. 1000 bezpłatnych wiadomości serwisowych miesięcznie dla każdego numeru firmowego, potem stawka Meta za wiadomość.",
              ],
            },
          ],
        },
        {
          heading: "Sam wykonywałem tę pracę ręcznie",
          blocks: [
            {
              type: "p",
              text: "Sam pracowałem w obsłudze klienta, obsługiwałem zgłoszenia i ręcznie przygotowywałem raporty, więc wiem, co spowalnia zespół wsparcia i w jakich sprawach klienci nadal chcą rozmawiać z człowiekiem.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "Czy bot zastąpi mój zespół wsparcia?",
          a: "Nie. Odpowiada na częste, powtarzalne pytania, a wszystko inne przekazuje Twojemu zespołowi. Jeśli oczekujesz, że AI zastąpi Twój zespół, nie jestem właściwą osobą.",
        },
        {
          q: "Czy muszę zmieniać helpdesk?",
          a: "Nie. Automatyzacja powstaje w helpdesku, którego już używasz, np. Zendesk, Freshdesk lub Jira Service Management.",
        },
        {
          q: "Jak wdrożenie wypada w porównaniu z agentem AI rozliczanym za rozwiązanie?",
          a: "Agenci AI w helpdeskach są często rozliczani za rozwiązanie, więc koszt rośnie razem z Twoim wolumenem; wdrożenie opłacasz jednorazowo, plus opisane wyżej koszty bieżące. Mój bezpłatny kalkulator kosztów agenta AI obsługi klienta porównuje obie opcje przy Twoim wolumenie.",
        },
        {
          q: "Co dzieje się po uruchomieniu?",
          a: "30 dni wsparcia jest w cenie: jeśli coś się zepsuje, naprawiam to. Dostajesz dokumentację, aby Twój zespół mógł utrzymywać automatyzację; dalsze wsparcie jest dostępne, ale opcjonalne.",
        },
      ],
    },
  },
};

export default pl;
