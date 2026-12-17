// Autorskie dialogi i rekwizyty; fikcyjna jest noc w muzeum, a nie fakty historyczne.
export const game = {
  title: 'Tajemnica dwóch pieczęci',
  subtitle: 'Nocny quest · Powstanie styczniowe',
  intro: 'O świcie otwiera się wystawa o powstaniu styczniowym. Ktoś pomieszał archiwalne karty, a gablota z dwoma dokumentami nie chce się otworzyć. Przejdź przez drukarnię, kreślarnię i salę wystawy. Zbierz dowody, uruchom trzy mechanizmy i napraw podpisy. Masz czas: cała historia rozgrywa się jednej fikcyjnej nocy, ale w grze nie ma odliczania.',
  finale: 'Światła gabloty zapaliły się. Pod dwiema pieczęciami są już właściwe podpisy. Teraz potrafisz wyjaśnić zwiedzającym, dlaczego rząd powstańczy i car obiecywali ziemię tym samym ludziom, choć mieli przeciwne cele.',
  oralCheck: {
    prompt: 'Próba przewodnika: dlaczego car ogłosił uwłaszczenie w Królestwie jeszcze podczas powstania? Powiedz na głos własnymi słowami, potem porównaj z odpowiedzią.',
    answer: 'Rząd powstańczy chciał uzyskać poparcie chłopów. Car wydał własne ukazy, aby zmniejszyć ich poparcie dla powstania; jego administracja mogła wprowadzić reformę na szeroką skalę.'
  },
  sources: [
    {label:'ZPE · geneza powstania', url:'https://zpe.gov.pl/a/geneza-powstania-styczniowego/D13MRJN3L'},
    {label:'ZPE · zasięg i przebieg powstania', url:'https://zpe.gov.pl/a/przebieg-powstania-styczniowego-w-roznych-regionach-ziem-polskich/DgA5qnbbK'},
    {label:'Archiwum Państwowe w Szczecinie · Pomorze i powstanie', url:'https://www.szczecin.ap.gov.pl/pl/powstanie-styczniowe-1863-z-perspektywy-wladz-pruskiego-pomorza'},
    {label:'Archiwum Główne Akt Dawnych · postacie i dokumenty', url:'https://agad.gov.pl/J63/'},
    {label:'ZPE · uwłaszczenie w trzech zaborach', url:'https://zpe.gov.pl/a/przeczytaj/D1FeWkHbN'},
    {label:'Podstawa programowa historii · punkt XXI', url:'https://eli.gov.pl/api/acts/DU/2024/996/text.html'}
  ]
};

export const chapters = [
  {
    id:'drukarnia',
    title:'Zatrzymana prasa',
    eyebrow:'Rozdział 1 · Drukarnia',
    description:'W prasie utknęły paski kroniki. Ktoś dopisał, że Wielopolski chciał wywołać powstanie. Zbadaj trzy stanowiska i ustaw czcionki tak, aby wydruk pokazał, co naprawdę się stało.',
    art:'art/drukarnia.svg',
    clues:[
      {id:'gazeta',title:'Próbna odbitka z prasy',copy:'Po klęsce Rosji w wojnie krymskiej w Królestwie pojawiła się nadzieja na reformy. W Warszawie odbywały się manifestacje patriotyczne. Gdy władze tłumiły protesty, wzrastała niechęć do rządów carskich.',x:20.94,y:60.95,source:'Kronika redakcyjna, rekonstrukcja · odwilż posewastopolska i wydarzenia 1861 r.'},
      {id:'notatka',title:'Notatka spod sznurka',copy:'Aleksander Wielopolski stawiał na reformy w porozumieniu z carem. Chciał osłabić tajne organizacje. Z jego inicjatywy w styczniu 1863 r. przeprowadzono w Warszawie brankę: nadzwyczajny przymusowy pobór do armii rosyjskiej.',x:52.03,y:55,source:'Rekonstrukcja notatki · intencja władz'},
      {id:'korekta',title:'Korekta w szufladzie',copy:'Czerwoni przygotowywali zryw, a biali uważali, że jest na niego za wcześnie. Branka groziła utratą działaczy, więc konspiratorzy przyspieszyli decyzję. 22 stycznia 1863 r. ogłoszono manifest władz powstańczych.',x:80,y:61.9,source:'Adnotacja redaktora, rekonstrukcja · decyzja władz powstańczych'}
    ],
    puzzle:{
      kind:'sequence',
      prompt:'Złóż kronikę od tła wydarzeń do skutku. Włóż cztery pasujące paski po kolei; dwa są fałszywymi dopiskami.',
      slots:['Co narastało?','Co zrobiły władze?','Jak zareagowali organizatorzy?','Co stało się potem?'],
      options:[
        {id:'wczesniej',label:'Organizatorzy przyspieszają rozpoczęcie zrywu.'},
        {id:'spokoj',label:'Branka rozwiązuje konflikt i protesty ustają.'},
        {id:'branka',label:'Władze przeprowadzają brankę, by osłabić konspirację.'},
        {id:'manifest',label:'Władze powstańcze ogłaszają manifest 22 I 1863.'},
        {id:'sprzeciw',label:'Manifestacje i represje nasilają sprzeciw wobec władz.'},
        {id:'ugoda',label:'Wielopolski organizuje powstanie przeciw carowi.'}
      ],
      solution:['sprzeciw','branka','wczesniej','manifest'],
      hint:'Odbitka z prasy opisuje dłuższe tło. Notatka mówi, jak władze chciały powstrzymać zryw, a korekta: dlaczego wyszło odwrotnie.',
      failure:'Prasa się zacięła. Nie myl zamierzonego celu branki z jej skutkiem, a potem sprawdź kolejność.',
      success:'Prasa ruszyła! Wydrukowałeś prawdziwy ciąg zdarzeń: sprzeciw narastał wcześniej, a branka była bezpośrednim bodźcem. Plan władz przyspieszył decyzję, której miał zapobiec.'
    },
    reward:'Odbitka kroniki',
    done:'Spod prasy wysunęła się odbitka z adresem kreślarni.'
  },
  {
    id:'kreslarnia',
    title:'Mapa z błędną legendą',
    eyebrow:'Rozdział 2 · Kreślarnia',
    description:'Na wielkiej mapie ktoś oznaczył Gdańsk tak samo jak miejsce działań powstańczych. Rozwiń szkice i odczytaj korespondencję. Ustal, gdzie według tych kart działały oddziały, a skąd tylko płynęła pomoc.',
    art:'art/kreslarnia.svg',
    clues:[
      {id:'szkic',title:'Szkic Królestwa',copy:'Królestwo Polskie pod władzą cara było głównym obszarem zrywu. Z Warszawy działała podziemna administracja Rządu Narodowego; w różnych częściach Królestwa działały oddziały powstańcze bez stałej linii frontu.',x:20.94,y:60.95,source:'Opinia kustosza do szkicu, rekonstrukcja · obszar główny'},
      {id:'rulon',title:'Zwinięta karta ze wschodu',copy:'Powstanie objęło także ziemie litewsko-białoruskie. Konstanty Kalinowski organizował tam działania powstańcze. To świadectwo zrywu poza Królestwem Polskim, a nie tylko zbiórek dla powstańców.',x:52.03,y:55,source:'Karta archiwalna, rekonstrukcja · wybrane obszary'},
      {id:'list',title:'List z Pomorza Gdańskiego',copy:'Pomorze Gdańskie należało wtedy do Prus. Mieszkańcy zbierali środki, a ochotnicy ruszali do oddziałów w innych regionach. Na tej karcie miejsce wysłania pomocy nie jest miejscem walk.',x:80,y:61.9,source:'Opis na podstawie Archiwum Państwowego w Szczecinie'}
    ],
    puzzle:{
      kind:'map',
      prompt:'Połóż dwa znaczniki tam, gdzie znalezione dokumenty potwierdzają działania oddziałów. Nie myl pochodzenia ochotników z miejscem ich działań. To fragment mapy powstania, nie pełna mapa granic.',
      options:[
        {id:'pomorze',label:'Pomorze Gdańskie',x:29,y:21},
        {id:'litwa',label:'Ziemie litewsko-białoruskie',x:74,y:26},
        {id:'galicja',label:'Galicja',x:43,y:76},
        {id:'krolestwo',label:'Królestwo Polskie',x:47,y:51}
      ],
      solution:['krolestwo','litwa'],
      hint:'Szukaj informacji o działających tam oddziałach. List z Pomorza opisuje zbiórkę i wyjazd ochotników, a nie działania w regionie.',
      failure:'Podświetlenie mapy nie działa. Porównaj szkic Królestwa i kartę ze wschodu z treścią pomorskiego listu.',
      success:'Mapa rozbłysła! Działania poświadczają szkic Królestwa i karta o ziemiach litewsko-białoruskich. Także na części ziem ukraińskich dochodziło do wystąpień. Pomoc z Pomorza potwierdza, że granica zaboru nie była granicą poparcia dla zrywu.'
    },
    reward:'Prawdziwa legenda mapy',
    done:'W prawidłowo podświetlonej ramie zobaczyłeś klucz do sali wystawy.'
  },
  {
    id:'wystawa',
    title:'Dwie pieczęcie',
    eyebrow:'Rozdział 3 · Sala wystawy',
    description:'Na gablocie zostały cztery puste pola. Masz dwa dokumenty, dwa różne lata i dwie różne intencje. Sprawdź rejestr oraz odwroty kart, zanim przyłożysz pieczęcie.',
    art:'art/wystawa.svg',
    clues:[
      {id:'a',title:'Dokument A · 22 I 1863',copy:'Tymczasowy Rząd Narodowy ogłosił manifest i dekrety. Chłopi mieli otrzymać na własność użytkowaną ziemię. Władze powstańcze liczyły, że uwłaszczenie przekona wieś do wsparcia sprawy niepodległościowej.',x:20.94,y:60.95,source:'Streszczenie manifestu i dekretów, nie cytat'},
      {id:'b',title:'Dokument B · 2 III 1864',copy:'Car Aleksander II wydał ukazy o uwłaszczeniu w Królestwie jeszcze podczas powstania. Chciał osłabić poparcie wsi dla zrywu. Jego administracja mogła wykonać reformę w Królestwie na dużą skalę.',x:52.03,y:55,source:'Streszczenie ukazów carskich, nie cytat'},
      {id:'rejestr',title:'Rejestr trzech zaborów',copy:'W zaborze pruskim uwłaszczenie przebiegało etapami, w Wielkopolsce ważna była regulacja z 1823 r. W Galicji wprowadzono je w 1848 r. podczas Wiosny Ludów. Tu porównujesz dwie decyzje o ziemi w Królestwie Polskim, wydane przez przeciwne strony powstania.',x:80,y:61.9,source:'Zestawienie do wystawy · uwłaszczenie oznacza otrzymanie ziemi na własność'}
    ],
    puzzle:{
      kind:'pair',
      prompt:'Uzupełnij obie etykiety, przypisując każdego autora i każdy cel do właściwej daty. Dwa kartoniki nie pasują.',
      slots:['A · 22 I 1863 · kto?','A · 22 I 1863 · po co?','B · 2 III 1864 · kto?','B · 2 III 1864 · po co?'],
      options:[
        {id:'car',label:'Aleksander II'},
        {id:'zyskac',label:'Pozyskać mieszkańców wsi dla powstania'},
        {id:'prusy',label:'Władze pruskie'},
        {id:'rzad',label:'Tymczasowy Rząd Narodowy'},
        {id:'zlaczyc',label:'Połączyć reformy wszystkich zaborów w jeden akt'},
        {id:'oslabic',label:'Osłabić poparcie mieszkańców wsi dla powstania'}
      ],
      solution:['rzad','zyskac','car','oslabic'],
      hint:'Otwórz oba dokumenty. Styczeń 1863 to początek powstania i decyzja jego władz. Car wydał późniejszy dokument i nie chciał pomóc powstańcom.',
      failure:'Pieczęcie nie pasują. Sprawdź osobno: kto wydał każdy dokument i co chciał osiągnąć.',
      success:'Gablota jest otwarta. Obie strony przyznawały chłopom ziemię, ale w przeciwnych celach. Nie myl ogłoszenia dekretów przez władze powstańcze z wykonaniem reformy przez carską administrację. Klęska powstania przyniosła też represje: zsyłki, konfiskaty i nasilenie rusyfikacji.'
    },
    reward:'Klucz kustosza',
    done:'Naprawiłeś podpisy. Wystawa jest gotowa do otwarcia.'
  }
];
