/** Letters people bring to the office. A body chunk is plain text, or [legal, plain, note?]:
 *  the legal words, the same thing in plain Polish, and the number of the red-pen note that goes with it. */
export type Chunk = string | [string, string, number?];
export type LetterT = {
  id: string; pick: string; from: string; sender: string[]; stamp: string; sig: string; date: string;
  title: string; body: Chunk[]; notes: string[]; top: string;
  /** the deadline, big, at the end of reading */
  days: string; what: string;
};

export const LETTERS: LetterT[] = [
  {
    id: 'nakaz', pick: 'Nakaz zapłaty', from: 'z sądu',
    sender: ['Sąd Rejonowy dla Krakowa-Śródmieścia', 'w Krakowie, I Wydział Cywilny', 'ul. Przy Rondzie 7, 31-547 Kraków'],
    stamp: 'ZA POTWIERDZENIEM ODBIORU', sig: 'Sygn. akt I Nc 1418/26', date: 'Kraków, dnia 2 grudnia 2026 r.',
    title: 'Nakaz zapłaty w postępowaniu upominawczym',
    body: [
      'Referendarz sądowy ',
      ['nakazuje pozwanemu', 'mówi Ci'],
      ', aby zapłacił powodowi kwotę 8 450,00 zł ',
      ['wraz z odsetkami ustawowymi za opóźnienie', 'plus odsetki za każdy dzień spóźnienia'],
      ' oraz kwotę 1 017,00 zł ',
      ['tytułem zwrotu kosztów procesu', 'za ich prawnika i sąd', 0],
      ', ',
      ['w terminie dwóch tygodni od doręczenia nakazu', 'w 14 dni od dnia, w którym odbierzesz list', 1],
      ' albo wniósł w tym terminie ',
      ['sprzeciw do tutejszego Sądu', 'sprzeciw do tego sądu', 2],
      '.',
    ],
    notes: [
      'to też da się podważyć',
      'liczy się dzień odbioru, nie data na piśmie',
      'jedno pismo i nakaz przestaje działać. potem zwykła rozprawa',
    ],
    top: 'nakaz to jeszcze nie wyrok',
    days: '14 dni', what: 'na sprzeciw, liczone od dnia odbioru listu',
  },
  {
    id: 'pozew', pick: 'Odpis pozwu o rozwód', from: 'z sądu',
    sender: ['Sąd Okręgowy w Krakowie', 'Wydział Cywilny Rodzinny', 'ul. Przy Rondzie 7, 31-547 Kraków'],
    stamp: 'ZA POTWIERDZENIEM ODBIORU', sig: 'Sygn. akt XI C 512/26', date: 'Kraków, dnia 27 listopada 2026 r.',
    title: 'Zarządzenie',
    body: [
      'Doręczyć pozwanej ',
      ['odpis pozwu o rozwód', 'kopię tego, co mąż złożył w sądzie', 0],
      ' wraz z załącznikami i ',
      ['zobowiązać pozwaną do złożenia odpowiedzi na pozew', 'poprosić Cię o Twoją wersję', 1],
      ' w terminie dwóch tygodni od doręczenia. Pozew zawiera żądanie ',
      ['rozwiązania małżeństwa przez rozwód bez orzekania o winie', 'rozwodu bez szukania winnego', 2],
      '.',
    ],
    notes: [
      'rozprawy jeszcze nie ma. to dopiero początek',
      'tu piszesz, czy się zgadzasz i co z dziećmi',
      'bez winy zwykle wystarcza jedna rozprawa',
    ],
    top: 'to dopiero początek sprawy',
    days: '14 dni', what: 'na odpowiedź na pozew, od dnia doręczenia',
  },
  {
    id: 'praca', pick: 'Wypowiedzenie umowy', from: 'od pracodawcy',
    sender: ['Logistyka Wschód sp. z o.o.', 'Dział Kadr', 'ul. Półłanki 12, 30-740 Kraków'],
    stamp: 'DO RĄK WŁASNYCH', sig: 'Nr KD/112/2026', date: 'Kraków, dnia 30 listopada 2026 r.',
    title: 'Wypowiedzenie umowy o pracę',
    body: [
      'Niniejszym ',
      ['rozwiązuję z Panem umowę o pracę zawartą na czas nieokreślony', 'zwalniamy Pana'],
      ' z zachowaniem okresu wypowiedzenia, który wynosi jeden miesiąc. ',
      ['Przyczyną wypowiedzenia jest utrata zaufania do pracownika', 'powód: „nie ufamy Panu”', 0],
      '. Przysługuje Panu ',
      ['prawo wniesienia odwołania do sądu pracy', 'prawo pójść z tym do sądu', 1],
      ' w terminie ',
      ['21 dni od dnia doręczenia niniejszego pisma', '3 tygodni od dnia, w którym dostał Pan to pismo', 2],
      '.',
    ],
    notes: [
      'ogólnik. przyczyna ma być konkretna, sądy często uznają to za za mało',
      'do 50 000 zł pracownik nie płaci opłaty',
      '21 dni, nie miesiąc',
    ],
    top: 'to da się podważyć',
    days: '21 dni', what: 'na odwołanie do sądu pracy, od dnia doręczenia',
  },
  {
    id: 'komornik', pick: 'Pismo od komornika', from: 'od komornika',
    sender: ['Komornik Sądowy przy Sądzie Rejonowym', 'dla Krakowa-Podgórza w Krakowie', 'ul. Kalwaryjska 40, 30-504 Kraków'],
    stamp: 'ZA POTWIERDZENIEM ODBIORU', sig: 'Km 2207/26', date: 'Kraków, dnia 4 grudnia 2026 r.',
    title: 'Zawiadomienie o wszczęciu egzekucji i zajęciu wynagrodzenia',
    body: [
      'Komornik, na podstawie ',
      ['tytułu wykonawczego', 'nakazu zapłaty z pieczątką, że wolno go ściągać', 0],
      ' w postaci nakazu zapłaty sygn. akt I Nc 1418/26, zawiadamia o wszczęciu egzekucji oraz o ',
      ['zajęciu wynagrodzenia za pracę dłużnika', 'tym, że część pensji pójdzie do komornika', 1],
      '. ',
      ['Na czynności komornika przysługuje skarga do sądu', 'jeśli komornik robi coś źle, możesz się poskarżyć', 2],
      '.',
    ],
    notes: [
      'nakaz nigdy do Ciebie nie dotarł? czasem da się wrócić do sprawy',
      'nie całą pensję. płaca minimalna netto zostaje Tobie (poza alimentami)',
      'na skargę jest tylko 7 dni',
    ],
    top: 'komornik to nie koniec rozmowy',
    days: '7 dni', what: 'na skargę na komornika, od dnia doręczenia zawiadomienia',
  },
];
