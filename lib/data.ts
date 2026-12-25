export type Area = { slug: string; title: string; items: string[]; deadline: string; from: string; story: string };

export const AREAS: Area[] = [
  { slug: 'rodzina', title: 'Rozwody i sprawy rodzinne', from: '3 500 zł',
    items: ['rozwód z orzekaniem i bez orzekania o winie', 'alimenty: ustalenie, podwyższenie, obniżenie', 'władza rodzicielska i kontakty z dzieckiem', 'podział majątku wspólnego', 'mediacje rodzinne'],
    deadline: 'Na odpowiedź na pozew sąd daje zwykle 14 dni.',
    story: 'Koszty dwójki dzieci wzrosły, a ojciec płacił tyle samo od sześciu lat. Sąd podwyższył alimenty z 1 200 do 1 900 zł miesięcznie. Sprawa trwała siedem miesięcy.' },
  { slug: 'spadki', title: 'Spadki', from: '1 800 zł',
    items: ['stwierdzenie nabycia spadku', 'zachowek', 'dział spadku', 'odrzucenie spadku z długami', 'testamenty'],
    deadline: 'Spadek z długami można odrzucić w ciągu 6 miesięcy od dnia, w którym dowiesz się o śmierci.',
    story: 'Ojciec zapisał cały majątek nowej żonie, córka dowiedziała się po pogrzebie. Biegły wycenił mieszkanie, a ugoda przyszła przed drugą rozprawą: 84 000 zł zachowku.' },
  { slug: 'praca', title: 'Prawo pracy', from: '2 400 zł',
    items: ['odwołanie od wypowiedzenia', 'zwolnienie dyscyplinarne', 'mobbing i dyskryminacja', 'zaległe wynagrodzenie i nadgodziny', 'umowy o zakazie konkurencji'],
    deadline: 'Na odwołanie od wypowiedzenia jest tylko 21 dni.',
    story: 'Pracownik magazynu dostał dyscyplinarkę za „naruszenie obowiązków”, bez jednego konkretnego zdarzenia. Sąd uznał zwolnienie za bezprawne i zasądził odszkodowanie.' },
  { slug: 'umowy', title: 'Umowy i mieszkania', from: '900 zł',
    items: ['przegląd umowy deweloperskiej', 'odbiór mieszkania z usterkami', 'umowy najmu', 'zasiedzenie i służebności', 'spory sąsiedzkie'],
    deadline: 'Umowę deweloperską czytamy przed notariuszem. U notariusza jest już za późno.',
    story: 'Deweloper spóźnił się z mieszkaniem o 11 miesięcy. Klienci odstąpili od umowy i odzyskali wszystkie wpłaty z rachunku powierniczego.' },
  { slug: 'kredyty', title: 'Długi, kredyty, komornik', from: '1 500 zł',
    items: ['sprzeciw od nakazu zapłaty', 'skarga na czynności komornika', 'kredyty frankowe', 'reklamacje i rękojmia', 'upadłość konsumencka'],
    deadline: 'Na sprzeciw od nakazu zapłaty jest 14 dni, na skargę na komornika tylko 7.',
    story: 'Nakaz zapłaty za stary abonament przyszedł na nieaktualny adres, a pierwszą wiadomością był komornik. Sąd uznał, że nakaz nie został doręczony, i sprawa wróciła do początku.' },
];

/** The deadlines people miss, shortest first. Each points at the area that handles it. */
export const DEADLINES: { n: string; unit: string; what: string; area: string }[] = [
  { n: '7', unit: 'dni', what: 'na skargę na czynności komornika', area: 'kredyty' },
  { n: '14', unit: 'dni', what: 'na sprzeciw od nakazu zapłaty', area: 'kredyty' },
  { n: '14', unit: 'dni', what: 'zwykle na odpowiedź na pozew o rozwód', area: 'rodzina' },
  { n: '21', unit: 'dni', what: 'na odwołanie od wypowiedzenia umowy o pracę', area: 'praca' },
  { n: '6', unit: 'miesięcy', what: 'na odrzucenie spadku z długami', area: 'spadki' },
  { n: '0', unit: 'dni', what: 'na poprawki w umowie deweloperskiej po podpisie u notariusza, więc czytamy ją wcześniej', area: 'umowy' },
];

/** One real-looking case, page by page: what happened and what the client got that day. */
export const FILE = [
  { d: '3 marca', t: 'Pierwsza rozmowa', p: '30 minut przy kawie. Pani M. chce rozwodu, mąż też, jest dwoje dzieci i wspólne mieszkanie.', you: 'Wiesz, że masz sprawę i że to raczej rozwód bez orzekania o winie.' },
  { d: '6 marca', t: 'Plan na jednej stronie', p: 'Co zrobimy, w jakiej kolejności, ile to potrwa i ile kosztuje: ryczałt 3 500 zł plus 600 zł opłaty sądowej.', you: 'Jedna kartka A4. Bez gwiazdek i drobnego druku.' },
  { d: '24 marca', t: 'Pozew w sądzie', p: 'Razem z planem opieki nad dziećmi, który rodzice ustalili wcześniej u mediatorki.', you: 'Kopia pozwu i trzy zdania mailem: co złożyliśmy i co teraz zrobi sąd.' },
  { d: '2 czerwca', t: 'Rozprawa', p: 'Jedna, 40 minut. Sąd przesłuchuje oboje i zatwierdza plan dotyczący dzieci.', you: 'Dzień wcześniej telefon: kto pyta, o co, gdzie usiąść.' },
  { d: '23 czerwca', t: 'Wyrok prawomocny', p: 'Nikt się nie odwołał. Mieszkanie dzielą osobno, w ugodzie u notariusza.', you: 'Wyrok i kartka: co zmienić w urzędzie, w banku, w szkole.' },
];

export const PARTNERS = [
  { img: 'p02', name: 'adw. Anna Lipińska', sign: 'A. Lipińska', role: 'prawo rodzinne i spadkowe', since: 'adwokatka od 2009, mediatorka sądowa',
    line: 'Prowadzi rozwody, alimenty i spadki. Mediacje robi w tej samej sali, w której pijesz u nas kawę.', alt: 'Adwokatka Anna Lipińska przy biurku w kancelarii' },
  { img: 'p03', name: 'adw. Michał Kruk', sign: 'M. Kruk', role: 'prawo pracy, umowy i mieszkania', since: 'adwokat od 2012, wcześniej w dziale prawnym dewelopera',
    line: 'Czyta umowy o pracę i umowy deweloperskie, zanim je podpiszesz. Wcześniej sam pisał je po stronie dewelopera.', alt: 'Adwokat Michał Kruk przy oknie kancelarii' },
];

export const OFFICE = [
  { img: 'p05', name: 'apl. adw. Zofia Mazur', role: 'aplikantka, pisze pisma', alt: 'Aplikantka Zofia Mazur z teczkami w korytarzu kancelarii' },
  { img: 'p06', name: 'Karolina Wójcik', role: 'sekretariat, terminy, pierwszy telefon', alt: 'Karolina Wójcik przy biurku z zieloną lampą' },
  { img: 'p07', name: 'Tomasz Bielak', role: 'rozliczenia i faktury', alt: 'Tomasz Bielak przegląda dokumenty przy biurku' },
];

/** Court words, crossed out and written plainly. `w` is the word, `plain` what people actually mean by it, `def` the short explanation. */
export const GLOSSARY: { w: string; plain: string; def: string }[] = [
  { w: 'Alimenty', plain: 'ile drugi rodzic dokłada do życia dziecka', def: 'Pieniądze na utrzymanie, zwykle dziecka. Płaci się je co miesiąc, do ustalonego dnia.' },
  { w: 'Apelacja', plain: 'nie zgadzam się, niech sprawdzi to inny sąd', def: 'Odwołanie od wyroku do sądu wyższej instancji. Masz na nią 14 dni od doręczenia wyroku z uzasadnieniem.' },
  { w: 'Doręczenie', plain: 'dzień, od którego liczy się termin', def: 'Dzień, w którym odbierasz list z sądu. Jeśli go nie odbierzesz, po 14 dniach od pierwszego awizo list i tak uznaje się za doręczony.' },
  { w: 'Komornik', plain: 'ten, kto ściąga dług, jeśli nie zapłacisz', def: 'Urzędnik, który na podstawie tytułu wykonawczego ściąga dług: z pensji, konta albo majątku.' },
  { w: 'Kurator', plain: 'ktoś, kogo wyznacza sąd, żeby czegoś pilnował', def: 'Osoba wyznaczona przez sąd, na przykład do nadzoru nad kontaktami z dzieckiem albo do reprezentowania kogoś, kogo nie da się znaleźć.' },
  { w: 'Mediacja', plain: 'rozmowa przy stole zamiast wojny w sądzie', def: 'Rozmowa stron z neutralnym mediatorem. Ugoda zatwierdzona przez sąd działa jak wyrok.' },
  { w: 'Nakaz zapłaty', plain: 'ktoś twierdzi, że jesteś mu winny, a sąd na razie mu uwierzył', def: 'Decyzja sądu bez rozprawy, że masz komuś zapłacić. Możesz wnieść sprzeciw w 14 dni.' },
  { w: 'Odpis', plain: 'kopia, którą dostaje druga strona', def: 'Kopia pisma, którą sąd wysyła drugiej stronie sprawy, na przykład odpis pozwu.' },
  { w: 'Pełnomocnictwo', plain: 'zgoda, żeby adwokat chodził do sądu za Ciebie', def: 'Dokument, w którym pozwalasz adwokatowi działać w Twoim imieniu w konkretnej sprawie.' },
  { w: 'Pozew', plain: 'list do sądu, od którego zaczyna się sprawa', def: 'Pismo, które zaczyna sprawę w sądzie. Opisuje, czego ktoś chce i dlaczego.' },
  { w: 'Prawomocny', plain: 'koniec, odwołać się już nie da', def: 'Wyrok, którego nie da się już zaskarżyć. Od tego momentu trzeba go wykonać.' },
  { w: 'Ryczałt', plain: 'jedna cena za całość', def: 'Wynagrodzenie ustalone z góry za całą sprawę. Nie płacisz osobno za każdy telefon czy pismo.' },
  { w: 'Sprzeciw', plain: 'nie zgadzam się z nakazem', def: 'Pismo przeciw nakazowi zapłaty, składane w 14 dni od doręczenia. Nakaz przestaje działać i sprawa idzie na zwykłą rozprawę.' },
  { w: 'Sygnatura', plain: 'numer Twojej sprawy w sądzie', def: 'Oznaczenie sprawy, na przykład I C 412/26. Podajesz je w każdym piśmie i przy każdym telefonie do sądu.' },
  { w: 'Tytuł wykonawczy', plain: 'papier, z którym komornik może zacząć działać', def: 'Wyrok albo nakaz zapłaty z klauzulą wykonalności, czyli pieczątką sądu, że wolno go ściągać.' },
  { w: 'Uzasadnienie', plain: 'dlaczego sąd tak zdecydował', def: 'Pisemne wyjaśnienie wyroku. Trzeba o nie poprosić w 7 dni od ogłoszenia wyroku, jeśli chcesz złożyć apelację.' },
  { w: 'Zachowek', plain: 'nawet jeśli testament Cię pominął, coś Ci się należy', def: 'Pieniądze dla najbliższych pominiętych w testamencie: połowa udziału, który by dostali bez testamentu, a dla osoby niepełnoletniej albo trwale niezdolnej do pracy dwie trzecie.' },
];
