export type Spec = { n: string; slug: string; title: string; short: string; note: string; items: string[]; from: string; page?: string };

export const SPECS: Spec[] = [
  { n: '2.1', slug: 'rodzina', title: 'Rozwody i sprawy rodzinne', short: 'rozwód, alimenty, kontakty z dzieckiem, podział majątku', from: '3 500 zł', page: '/specjalizacje/rozwod/',
    note: 'Rozwód bez orzekania o winie trwa zwykle 3–6 miesięcy i kończy się na jednej rozprawie.',
    items: ['rozwód z orzekaniem i bez orzekania o winie', 'alimenty: ustalenie, podwyższenie, obniżenie', 'władza rodzicielska i kontakty z dzieckiem', 'podział majątku wspólnego', 'mediacje rodzinne'] },
  { n: '2.2', slug: 'spadki', title: 'Spadki', short: 'stwierdzenie nabycia spadku, zachowek, dział spadku', from: '1 800 zł',
    note: 'Zachowek to pieniądze, które należą się najbliższym, nawet jeśli testament ich pomija.',
    items: ['stwierdzenie nabycia spadku', 'zachowek', 'dział spadku', 'odrzucenie spadku z długami', 'testamenty'] },
  { n: '2.3', slug: 'praca', title: 'Prawo pracy', short: 'zwolnienia, mobbing, zaległe wynagrodzenie, nadgodziny', from: '2 400 zł',
    note: 'Na odwołanie od wypowiedzenia masz tylko 21 dni. Nie czekaj.',
    items: ['odwołanie od wypowiedzenia', 'zwolnienie dyscyplinarne', 'mobbing i dyskryminacja', 'zaległe wynagrodzenie i nadgodziny', 'umowy o zakazie konkurencji'] },
  { n: '2.4', slug: 'umowy', title: 'Umowy i nieruchomości', short: 'zakup mieszkania, umowa z deweloperem, najem', from: '900 zł',
    note: 'Sprawdzamy umowę deweloperską, zanim pójdziesz do notariusza. Tam jest już za późno.',
    items: ['przegląd umowy deweloperskiej', 'odbiór mieszkania z usterkami', 'umowy najmu', 'zasiedzenie, służebności', 'spory sąsiedzkie'] },
  { n: '2.5', slug: 'kredyty', title: 'Konsumenci i kredyty', short: 'frankowicze, reklamacje, windykacja', from: '1 500 zł',
    note: 'Jeśli dostałeś nakaz zapłaty, masz 14 dni na sprzeciw.',
    items: ['kredyty frankowe', 'sprzeciw od nakazu zapłaty', 'reklamacje i rękojmia', 'windykacja i komornik', 'upadłość konsumencka'] },
];

export const SPEC_NOTES: Record<string, string> = {
  rodzina: 'Rozwód to nie zawsze wojna. 70% naszych rozwodów kończy się bez orzekania o winie.',
  spadki: 'Na odrzucenie spadku z długami masz 6 miesięcy od dnia, w którym dowiedziałeś się o śmierci.',
  praca: 'Pracownik nie płaci opłaty sądowej, jeśli wartość sporu nie przekracza 50 000 zł.',
  umowy: 'Przegląd umowy deweloperskiej kosztuje mniej niż jedna rata kredytu, a może zaoszczędzić dziesiątki tysięcy.',
  kredyty: 'Nakaz zapłaty to nie wyrok. Masz 14 dni na sprzeciw, a wtedy sprawa zaczyna się od nowa.',
};

export const STEPS = [
  { n: '4.1', t: 'Rozmowa', d: '30 minut, bezpłatnie, w kancelarii albo online. Mówisz, co się stało. My mówimy, czy jest sprawa.' },
  { n: '4.2', t: 'Plan na piśmie', d: 'Dostajesz jedną stronę: co zrobimy, ile to potrwa, ile kosztuje. Bez gwiazdek.' },
  { n: '4.3', t: 'Prowadzenie', d: 'Każde pismo z sądu tłumaczymy w ciągu 24 godzin. Wiesz, co się dzieje, bez dzwonienia.' },
  { n: '4.4', t: 'Zakończenie', d: 'Wyrok, ugoda albo decyzja, żeby odpuścić. Mówimy uczciwie, co się opłaca.' },
];

export const PARTNERS = [
  { img: 'p02', name: 'adw. Anna Lipińska', role: 'Partnerka · prawo rodzinne i spadkowe', since: '2009, ORA Kraków', lang: 'polski, angielski', often: 'rozwody, zachowek',
    bio: 'Adwokatka od 2009 roku. Mediatorka sądowa. Prowadziła ponad 600 spraw rodzinnych, z czego dwie trzecie zakończyły się porozumieniem. Uczy studentów, jak pisać pisma, które da się zrozumieć.',
    quote: '„Najczęściej słyszę: szkoda, że nie przyszłam wcześniej. Przyjdź wcześniej.”', short: '„Najczęściej słyszę: szkoda, że nie przyszłam wcześniej.”' },
  { img: 'p03', name: 'adw. Michał Kruk', role: 'Partner · prawo pracy i nieruchomości', since: '2012, ORA Kraków', lang: 'polski, niemiecki', often: 'umowy deweloperskie, zwolnienia',
    bio: 'Adwokat od 2012 roku. Wcześniej pracował w dziale prawnym dewelopera, więc wie, gdzie w umowach chowa się drobny druk. Reprezentuje pracowników, nigdy pracodawców.',
    quote: '„Umowę czyta się przed podpisem. Po podpisie czyta się wyrok.”', short: '„Umowę czyta się przed podpisem. Po podpisie czyta się wyrok.”' },
];

export const OFFICE = [
  { img: 'p05', name: 'apl. adw. Zofia Mazur', role: 'Aplikantka, przygotowuje pisma' },
  { img: 'p06', name: 'Karolina Wróbel', role: 'Sekretariat, terminy, tłumaczy pisma z sądu' },
  { img: 'p07', name: 'Tomasz Bielak', role: 'Księgowość i rozliczenia' },
];

export const CASES = [
  { sig: 'SYGN. I C 412/24', t: 'Zachowek dla córki pominiętej w testamencie', res: '84 000 zł', time: '14 miesięcy',
    d: 'Ojciec zapisał cały majątek nowej żonie. Córka dowiedziała się po pogrzebie. Ustaliliśmy wartość mieszkania przez biegłego i wynegocjowaliśmy ugodę przed drugą rozprawą.',
    note: 'Zachowek to połowa tego, co dostałbyś bez testamentu. Dwie trzecie, jeśli jesteś małoletni.' },
  { sig: 'SYGN. IV P 88/25', t: 'Przywrócenie do pracy po zwolnieniu dyscyplinarnym', res: '+ 6 pensji', time: '9 miesięcy',
    d: 'Pracownik magazynu zwolniony za „naruszenie obowiązków”. Pracodawca nie podał konkretnego zdarzenia. Sąd uznał zwolnienie za bezprawne.',
    note: 'Zwolnienie dyscyplinarne musi wskazywać konkretne zachowanie. Ogólniki to błąd pracodawcy.' },
  { sig: 'SYGN. I C 1907/25', t: 'Odstąpienie od umowy z deweloperem', res: 'zwrot 212 000 zł', time: '5 miesięcy',
    d: 'Deweloper spóźnił się z oddaniem mieszkania o 11 miesięcy. Klienci odstąpili od umowy i odzyskali wszystkie wpłaty z rachunku powierniczego.',
    note: 'Rachunek powierniczy chroni Twoje wpłaty. Deweloper nie może ich wydać przed odbiorem.' },
  { sig: 'SYGN. III RC 55/24', t: 'Podwyższenie alimentów na dwoje dzieci', res: 'z 1 200 do 1 900 zł', time: '7 miesięcy',
    d: 'Koszty dzieci wzrosły, ojciec płacił tyle samo od 6 lat. Sąd podwyższył alimenty o 60%.',
    note: 'Alimenty można zmienić zawsze, gdy zmienią się potrzeby dziecka albo zarobki rodzica.' },
];

export const GLOSSARY: { w: string; plain: string; def: string }[] = [
  { w: 'Apelacja', plain: '„Nie zgadzam się z wyrokiem, niech sprawdzi to inny sąd.”', def: 'Odwołanie od wyroku do sądu wyższej instancji. Masz na nią 14 dni od doręczenia wyroku z uzasadnieniem.' },
  { w: 'Alimenty', plain: '„Ile drugi rodzic dokłada do życia dziecka.”', def: 'Pieniądze na utrzymanie, zwykle dziecka. Płaci się je co miesiąc, do określonego dnia.' },
  { w: 'Doręczenie', plain: '„Dzień, od którego liczy się termin.”', def: 'Moment, w którym odebrałeś list z sądu albo minął czas na odbiór awizo. Od tego dnia biegną terminy.' },
  { w: 'Komornik', plain: '„Ten, kto zabiera, jeśli nie zapłacisz.”', def: 'Urzędnik, który na podstawie prawomocnego wyroku ściąga dług: z pensji, konta albo majątku.' },
  { w: 'Kurator', plain: '„Ktoś, kto pilnuje, żeby wyrok był wykonywany.”', def: 'Osoba wyznaczona przez sąd, np. do nadzoru nad kontaktami z dzieckiem albo do reprezentowania nieobecnego.' },
  { w: 'Mediacja', plain: '„Rozmowa przy stole zamiast wojny w sądzie.”', def: 'Rozmowa stron z neutralnym mediatorem. Ugoda zatwierdzona przez sąd działa jak wyrok.' },
  { w: 'Nakaz zapłaty', plain: '„Ktoś twierdzi, że mu wisisz. Sąd na razie mu uwierzył.”', def: 'Decyzja sądu bez rozprawy, że masz komuś zapłacić. Możesz się sprzeciwić w 14 dni.' },
  { w: 'Pełnomocnictwo', plain: '„Upoważniam, żeby za mnie chodził do sądu.”', def: 'Dokument, w którym pozwalasz adwokatowi działać w Twoim imieniu w konkretnej sprawie.' },
  { w: 'Prawomocny', plain: '„Koniec, nie ma odwołania.”', def: 'Wyrok, którego nie da się już zaskarżyć. Od tego momentu trzeba go wykonać.' },
  { w: 'Pozew', plain: '„List do sądu z prośbą.”', def: 'Pismo, które zaczyna sprawę w sądzie. Opisuje, czego chcesz i dlaczego.' },
  { w: 'Ryczałt', plain: '„Jedna cena za całość.”', def: 'Wynagrodzenie ustalone z góry za całą sprawę. Nie płacisz osobno za każdy telefon czy pismo.' },
  { w: 'Sygnatura', plain: '„Numer Twojej sprawy w sądzie.”', def: 'Oznaczenie sprawy, np. I C 412/24. Podajesz je w każdym piśmie i przy każdym telefonie do sądu.' },
  { w: 'Uzasadnienie', plain: '„Dlaczego sąd tak zdecydował.”', def: 'Pisemne wyjaśnienie wyroku. Trzeba o nie poprosić w 7 dni, jeśli chcesz złożyć apelację.' },
  { w: 'Zachowek', plain: '„Nawet jeśli Cię wydziedziczył, coś Ci się należy.”', def: 'Pieniądze dla najbliższych pominiętych w testamencie. Połowa udziału, który by dostali bez testamentu.' },
];
