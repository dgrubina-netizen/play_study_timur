// Miniatures extend each existing subject. All tasks use original text, not scanned pages.
const jobs = [
  {
    key:'geography2', file:'geografia-2.html', subject:'Geografia', lab:'Środowisko Polski · cz. 2',
    title:'Dolina po ulewie', lead:'Ulewa zalała stację. Przebuduj dolinę, zanim nadejdzie druga fala.',
    steps:[
      {type:'basin',name:'Zatrzymaj falę',task:'Zmień teren. Fala ma nie przekroczyć 6 pól, a domy muszą stać poza strefą zalewową. Masz 6 monet.',
       clue:'Retencja to czasowe zatrzymanie wody. Mokradła spowalniają odpływ. Przeniesienie domów ogranicza straty, ale nie obniża fali.',
       help:'Najpierw odłóż 2 monety na domy. Poszukaj dwóch zmian, które razem zatrzymają co najmniej 6 pól wody za najwyżej 4 monety.',
       fact:'Mokradła i łąka spowalniają spływ. Przeniesienie domów ogranicza narażenie mieszkańców. To dwa różne sposoby ograniczania strat.'},
      {type:'path',name:'Ślad boi',task:'Boja jest na Bugu. Poprowadź ją z prądem aż do morza. Trzy przystanki po drodze, jedno zbędne pole.',
       clue:'W dorzeczu woda spływa do rzeki głównej. Bug jest dopływem Narwi, a Warta należy do innego dorzecza.',
       labels:['Narew','Wisła','Bałtyk','Warta'],n:3, start:'Bug',
       help:'Z Narwi woda płynie do Wisły. Warta wpada do Odry, nie do Wisły.',
       fact:'Bug → Narew → Wisła → Bałtyk. Warta też prowadzi do Bałtyku, ale przez Odrę.'}
    ]
  },
  {
    key:'january',file:'powstanie-styczniowe.html',subject:'Historia', lab:'Powstanie styczniowe · s. 100–105',
    title:'Zamienione pieczęcie',lead:'Dwie decyzje w sprawie ziemi trafiły do jednej teczki. Rozdziel je i sprawdź wiarygodność notatki.',
    steps:[
      {type:'wire',name:'Dwa dokumenty',task:'Do każdej daty i każdej decyzji przypnij odpowiednią etykietę. Każdej użyj raz.',
       clue:'W zapiskach z 1863 r. władze powstańcze zabiegają o poparcie chłopów. W 1864 r. car także przyznaje chłopom ziemię w Królestwie. To streszczenie, nie cytat.',
       pairs:[['22 I 1863','Dekrety władz powstańczych'],['2 III 1864','Ukaz carski'],['Cel powstańców','Przekonać wieś do udziału w zrywie'],['Cel cara','Osłabić poparcie dla powstania']],
       help:'Porównaj nie tylko przedmiot decyzji, lecz też autorów. Ukaz jest aktem władzy carskiej.',
       fact:'Obie strony obiecywały własność ziemi, ale miały przeciwne cele polityczne. Sam temat dokumentu nie wystarcza do ustalenia autora.'},
      {type:'evidence',name:'Fałszywy skrót',task:'W depeszy czytasz: „Powstanie wybuchło w styczniu, bo właśnie wtedy rozpoczęły się represje”. Zaznacz dwa fakty, które razem korygują to zdanie.',
       clue:'Rozróżnij przyczynę długotrwałą od bezpośredniego impulsu. Możesz trafić na prawdziwy fakt, który nie odpowiada na pytanie.',
       labels:['Już w 1861 r. władze tłumiły manifestacje patriotyczne.','Nadzwyczajny pobór do armii carskiej w styczniu 1863 r. przyspieszył wybuch.','W 1864 r. car wydał ukaz uwłaszczeniowy.','Traugutta aresztowano w 1864 r.'],n:2,
       help:'Jeden fakt musi być wcześniejszy niż styczeń 1863 r., drugi ma wyjaśnić konkretnie pośpiech w tym miesiącu.',
       fact:'Represje narastały wcześniej. Bezpośrednim impulsem była branka. Wydarzenia z 1864 r. nie mogły przyspieszyć wybuchu w 1863 r.'}
    ]
  },
  {
    key:'air',file:'powietrze.html',subject:'Chemia',lab:'§ 8 · Powietrze',
    title:'Kalibracja sondy',lead:'Sonda pomyliła jednostki. Odtwórz skład suchego powietrza w dwóch różnych próbkach.',
    steps:[
      {type:'air',size:100,name:'Wzorzec atmosfery',task:'Ustaw objętości gazów w 100 l suchego powietrza. Pozostałe gazy wypełnią resztę.',
       clue:'W szkolnym modelu objętościowym jest około 78% azotu, 21% tlenu i 1% innych gazów. To wartości zaokrąglone.',
       help:'W 100 litrach jeden procent oznacza jeden litr. Nie dodawaj argonu drugi raz: należy do „innych”.',
       fact:'78 l azotu + 21 l tlenu + 1 l pozostałych gazów daje 100 l. Wśród pozostałych przeważa argon.'},
      {type:'air',size:300,name:'Bufor w obserwatorium',task:'Nowa próbka ma 300 l. Ustaw oba główne gazy, zachowując ten sam skład procentowy.',
       clue:'Procent się nie zmienia, gdy zwiększasz objętość próbki o tym samym składzie. Zmienia się liczba litrów.',
       help:'Dla próbki trzy razy większej każdą objętość z poprzedniego pomiaru pomnóż przez 3.',
       fact:'W 300 l tego samego powietrza masz około 234 l azotu, 63 l tlenu i 3 l innych gazów.'}
    ]
  },
  {
    key:'english',file:'angielski.html',subject:'Angielski',lab:'Past Simple i Present Perfect',
    title:'Zerwana łączność', lead:'Załoga odbiera tylko urywki rozmowy po angielsku. Odtwórz dwie wymiany zdań.',
    steps:[
      {type:'radio',name:'Raport załogi',task:'Dokończ dwie wiadomości. W pierwszej liczy się skutek teraz, w drugiej dokładny moment wczoraj.',
       clue:'W tym brytyjskim dialogu użyj Present Perfect dla skutku odczuwalnego teraz. Gdy wiadomo, że coś zdarzyło się wczoraj, użyj Past Simple.',
       phrases:[['We ',' the key. We can’t enter now.',['have lost','have lose','did lost']],['We ',' it on the ship yesterday.',['left','have left','leave']]],
       help:'Po have potrzebujesz III formy: lose → lost → lost. Zakończony czas: leave → left.',
       fact:'We have lost the key. We left it on the ship yesterday. W pierwszym zdaniu ważny jest obecny skutek. Drugie mówi, kiedy to się stało.'},
      {type:'radio',name:'Odpowiedź z portu',task:'Teraz nadaj dwa pytania: najpierw o wynik do tej chwili, potem o konkretny rejs w zeszły piątek.',
       clue:'Po have/has stosuj III formę. Po did czasownik wraca do postaci podstawowej.',
       phrases:[['',' the spare key yet?',['Have you found','Have you find','Has you found']],['',' to the island last Friday?',['Did you sail','Did you sailed','Have you sailed']]],
       help:'W pierwszej wiadomości zwróć uwagę na „yet”, w drugiej na „last Friday”. W czasie przeszłym to did niesie informację o czasie.',
       fact:'Have you found the spare key yet? Did you sail to the island last Friday? „Did you sailed” zaznacza przeszłość podwójnie.'}
    ]
  },
  {
    key:'biology',file:'biologia.html',subject:'Biologia',lab:'Układ krwionośny',
    title:'Dwie pętle',lead:'Symulator krwiobiegu przerwał animację. Poprowadź erytrocyt przez obie pętle i obserwuj, gdzie zmienia się ilość tlenu.',
    steps:[
      {type:'pulse',name:'Pętla płucna',task:'Z prawej komory do lewego przedsionka. Dotknij kolejnych odcinków drogi przez płuca. Jeden odcinek jest z drugiej pętli.',
       clue:'Tętnica prowadzi krew od serca. W płucach krew pobiera tlen. Do serca wraca żyłami.',
       start:'Prawa komora', labels:['Tętnice płucne','Naczynia włosowate płuc','Żyły płucne','Lewy przedsionek','Aorta'],n:4,
       help:'Uboższa w tlen krew płynie tętnicami płucnymi, wymiana gazów zachodzi w naczyniach włosowatych, powrót prowadzi żyłami.',
       fact:'W krwiobiegu małym tętnice płucne niosą krew uboższą w tlen, a żyły płucne bogatszą. O nazwie naczynia decyduje kierunek.'},
      {type:'pulse',large:true,name:'Pętla ustrojowa',task:'Z lewego przedsionka krew trafia do lewej komory. Stamtąd przeprowadź ją przez tkanki do prawego przedsionka.',
       clue:'Krew opuszcza lewą komorę największą tętnicą. W tkankach oddaje tlen. Krew z większości ciała wraca żyłami głównymi.',
       start:'Lewa komora',labels:['Aorta i tętnice','Naczynia włosowate tkanek','Żyły główne','Prawy przedsionek','Żyły płucne'],n:4,
       help:'Najpierw aorta, potem wymiana z tkankami, powrót żyłami głównymi i prawy przedsionek.',
       fact:'W dużym obiegu krew zostawia tlen w tkankach. Z prawego przedsionka wpłynie do prawej komory i ruszy do płuc.'}
    ]
  },
  {
    key:'radar', subject:'Geografia',lab:'Radar Polski · 6 tematów',
    title:'Sygnały z granicy',lead:'Przywróć trzy nadajniki. Odczytaj współrzędne, a później sprawdź notatki geologa.',
    steps:[
      {type:'map',name:'Trzy meldunki',task:'Dotknij trzech nadajników w kolejności z dziennika. Jeden nie należy do tej trasy.',
       clue:'52,6°N 14,6°E → 54,4°N 18,7°E → 49,2°N 20,1°E. Mapa schematyczna, północ u góry.',
       labels:['Zachód · okolice Odry','Północ · okolice Gdańska','Południe · Tatry','Wschód · nad Bugiem'],n:3,
       coords:[[14.63,52.59],[18.65,54.35],[20.09,49.18],[23.18,52.29]],
       help:'W Polsce mniejsza wartość E to dalej na zachód. Im większa wartość N, tym dalej na północ.',
       fact:'Najpierw zachodni punkt nad Odrą, potem wybrzeże i Tatry. Mała wartość N w Polsce oznacza położenie bardziej na południe.'},
      {type:'wire',name:'Skrzynki z terenu',task:'Podłącz każdą etykietę do pasującego opisu.',
       clue:'Budowa skały mówi o jej pochodzeniu. Skandynawskie głazy na polskich nizinach świadczą o działalności lądolodu.',
       pairs:[['Granit','Powoli stygł w głębi Ziemi'],['Bazalt','Szybko stygł z lawy'],['Głaz narzutowy ze Skandynawii','Przyniósł go lądolód'],['Marmur','Powstał z przeobrażenia wapienia']],
       help:'Dwie skały magmowe odróżnia tempo stygnięcia. Marmur to skała przeobrażona.',
       fact:'Granit i bazalt są magmowe, lecz powstają w innych warunkach. „Głaz narzutowy” opisuje transport, nie rodzaj skały.'}
    ]
  },
  {
    key:'archive',file:'historia.html', subject:'Historia', lab:'Dział II · tematy 1–3',
    title:'Granice na kalce', lead:'Mapę z 1815 r. podpisano współczesnymi nazwami. Wymień legendę, a potem rozpoznaj ślady zmiany ustroju.',
    steps:[
      {type:'wire',name:'Mapa po kongresie',task:'Przyporządkuj czterem miastom podpisy z 1815 roku.',
       clue:'Kongres wiedeński rozdzielił ziemie dawnego Księstwa Warszawskiego. Nie wszystkie ziemie dawnej Rzeczypospolitej należały do Królestwa Polskiego.',
       pairs:[['Warszawa','Królestwo Polskie'],['Poznań','Wielkie Księstwo Poznańskie pod władzą Prus'],['Kraków','Wolne Miasto'],['Lwów','Galicja pod władzą Austrii']],
       help:'Kraków nie był jeszcze częścią Galicji. Poznań przypadł Prusom, a Warszawa była stolicą Królestwa.',
       fact:'Car był jednocześnie królem Polski. Unia personalna nie oznaczała, że Warszawa i Poznań należały do jednego państwa.'},
      {type:'evidence',name:'Dowody ograniczenia autonomii',task:'Znajdź dwa ślady wprowadzenia Statutu Organicznego po klęsce powstania listopadowego.',
       clue:'W 1832 r. Statut zastąpił konstytucję. Szukasz dwóch utraconych instytucji Królestwa, nie dowolnych wydarzeń z XIX wieku.',
       labels:['Zlikwidowano własny sejm Królestwa.','Zniesiono odrębne wojsko Królestwa.','Utworzono Wolne Miasto Kraków.','Królestwo otrzymało konstytucję w 1815 r.'],n:2,
       help:'Szukaj zmian dotyczących stanowienia prawa i samodzielności wojskowej.',
       fact:'Utrata własnego sejmu i odrębnego wojska ograniczyła autonomię. Pozostałe informacje odnoszą się do 1815 r.'}
    ]
  },
  {
    key:'chemistry',file:'chemia.html',subject:'Chemia',lab:'Szyfr pierwiastków',
    title:'Zgubione etykiety',lead:'Terminal odczytuje tylko symbole chemiczne. Nadaj dwa kody, rozróżniając podobne znaki.',
    steps:[
      {type:'symbol',name:'Kod próbek',task:'Wystukaj symbole w kolejności z listu przewozowego. Dwie płytki są zbędne.',
       clue:'Sód → potas → wapń → węgiel. Druga litera symbolu, jeśli jest, musi być mała.',
       labels:['Na','K','Ca','C','N','Cu'], n:4,
       help:'Sód pochodzi od natrium, potas od kalium. Wapń to calcium, a węgiel to carbon.',
       fact:'Na, K, Ca, C. N oznacza azot, nie sód. Cu to miedź, nie węgiel.'},
      {type:'symbol',name:'Kod metali',task:'Wpisz drugi kod za pomocą płytek. Zachowaj kolejność od pierwszej próbki do ostatniej.',
       clue:'Żelazo → miedź → srebro → cyna → ołów. To lista oddzielnych symboli, nie wzór związku.',
       labels:['Fe','Cu','Ag','Sn','Pb','Mg','Si'], n:5,
       help:'Łacińskie nazwy to ferrum, cuprum, argentum, stannum i plumbum. Si to krzem.',
       fact:'Fe, Cu, Ag, Sn, Pb. Dwie ostatnie etykiety odpowiadają cynie i ołowiowi. Cyna (Sn) to nie cynk (Zn).'}
    ]
  },
  {
    key:'map',file:'krainy-polski.html',subject:'Geografia',lab:'Krainy geograficzne Polski',
    title:'Lot z północy',lead:'Odtwórz zapis przelotu przez Polskę i uporządkuj kolejne przybliżenia mapy.',
    steps:[
      {type:'map',name:'Plan przelotu',task:'Zaznacz kolejno cztery miejsca z opisu. Uważaj na drugi łańcuch górski na południowym zachodzie.',
       clue:'Zatoka Gdańska → Pojezierze Mazurskie → Nizina Mazowiecka → Tatry. Punkty na mapie są orientacyjne.',
       labels:['Zatoka Gdańska','Pojezierze Mazurskie','Nizina Mazowiecka','Tatry','Sudety'],n:4,
       coords:[[18.84,54.44],[21.60,53.79],[20.96,52.28],[20.05,49.25],[16.01,50.75]],
       help:'Z wybrzeża leć na wschód, potem nad okolice Warszawy. Tatry leżą na południu, na wschód od Sudetów.',
       fact:'Przelot kończy się w Tatrach. Sudety leżą dalej na zachód, przy granicy z Czechami.'},
      {type:'path',name:'Przybliż obraz',task:'Ustaw trzy poziomy zbliżenia, od największego obszaru do najwęższego pasma. Pomiń element z innego łańcucha.',
       clue:'Na ekranie końcowym mają być Tatry. Kolejne przybliżenie zawsze pokazuje część poprzedniego obszaru.',
       labels:['Karpaty','Karpaty Zachodnie','Tatry','Karkonosze'], n:3,
       help:'Karpaty Zachodnie są częścią Karpat. Karkonosze należą do Sudetów.',
       fact:'Karpaty → Karpaty Zachodnie → Tatry. Gdyby celem były Karkonosze, trzeba by zacząć od Sudetów.'}
    ]
  },
  {
    key:'legacy',subject:'Historia',lab:'Archiwum 1815–1832',
    title:'Redakcja w Warszawie',lead:'Zbadaj informacje z kilku lat. Odtwórz chronologię, zanim opieczętujesz numer z 1830 r.',
    steps:[
      {type:'path',name:'Rozsypane kartki',task:'Ułóż wydarzenia od najwcześniejszego do najpóźniejszego.',
       clue:'Konstytucja obowiązywała przed nocą listopadową. Sejm zdetronizował Mikołaja I po wybuchu powstania. Statut był następstwem klęski.',
       labels:['Konstytucja Królestwa Polskiego','Noc listopadowa','Detronizacja Mikołaja I przez sejm','Statut Organiczny'],n:4,
       help:'Daty kolejnych kartek to 1815, 1830, 1831 i 1832.',
       fact:'Konstytucja → noc listopadowa → detronizacja → Statut Organiczny. Wybuch powstania i detronizacja to nie to samo wydarzenie.'},
      {type:'evidence',name:'Anachronizmy',task:'Jest 30 listopada 1830 r. Wybierz dwa zdania o wydarzeniach, które jeszcze nie nastąpiły. Usuń je z dzisiejszego numeru.',
       clue:'To rekonstrukcja ćwiczeniowa. Porównaj datę wydania z datami z poprzedniego etapu.',
       labels:['Sejm zdetronizował Mikołaja I.','Statut Organiczny zastąpił konstytucję.','W Warszawie rozpoczęło się powstanie.','Kongres wiedeński zakończył obrady w 1815 roku.'],n:2,
       help:'Szukasz lat 1831 i 1832. Powstanie wybuchło już w nocy z 29 na 30 listopada 1830 r.',
       fact:'Detronizacja w styczniu 1831 r. i Statut z 1832 r. byłyby w takim wydaniu wiadomościami z przyszłości.'}
    ]
  },
  {
    key:'expedition',subject:'Geografia',lab:'Ekspedycja · 7 misji',
    title:'Magazyn geologa',lead:'Ekspedycja wróciła z niepodpisanymi próbkami. Odtwórz trasę skrzyń i sprawdź ślady lądolodu.',
    steps:[
      {type:'wire',name:'Zwrot do kopalni',task:'Połącz każdą skrzynię z miejscem pozyskiwania tego surowca.',
       clue:'Dziennik: materiał na przewody z Lubina, sól z Kłodawy, dwa rodzaje paliwa z Bełchatowa i Bogdanki.',
       pairs:[['Rudy miedzi','Lubin'],['Sól kamienna','Kłodawa'],['Węgiel brunatny','Bełchatów'],['Węgiel kamienny','Bogdanka']],
       help:'Bełchatów to odkrywkowa kopalnia węgla brunatnego. Bogdanka leży na Lubelszczyźnie.',
       fact:'Miedź to surowiec metaliczny, sól kamienna to surowiec chemiczny, oba rodzaje węgla są energetyczne.'},
      {type:'evidence',name:'Archiwum lodu',task:'Dwie karty dotyczą śladów działalności lądolodu skandynawskiego lub jego wód w północnej Polsce. Zaznacz je.',
       clue:'Nie każda forma powstała dzięki lodowi jest dziełem lądolodu. Odróżnij wielką czaszę lodową od lodowca górskiego.',
       labels:['Głaz ze Skandynawii na pojezierzu','Rynna jeziorna wyżłobiona przez wody pod lądolodem','Kocioł lodowcowy w Tatrach','Starorzecze po odcięciu zakola rzeki'],n:2,
       help:'Kocioł w Tatrach wiąże się z lodowcem górskim. Starorzecze tworzy rzeka.',
       fact:'Głaz dowodzi transportu przez lód, rynna działania wód pod lądolodem. Obie wskazówki pomagają odtworzyć dawny krajobraz.'}
    ]
  },
  {
    key:'timeline',subject:'Historia',lab:'Maszyna czasu',
    title:'Zegar na wieży',lead:'Mechanizm obraca karty z dwóch stuleci. Ustaw oba bębny, żeby odzyskać ostatnią literę.',
    steps:[
      {type:'path',name:'Bęben XIX wieku',task:'Wybieraj wydarzenia od najwcześniejszego. Każde zostanie wpięte w oś czasu.',
       clue:'Kongres poprzedził oba polskie powstania. Wiosna Ludów oddziela powstanie listopadowe od styczniowego.',
       labels:['Kongres wiedeński','Wybuch powstania listopadowego','Wiosna Ludów','Wybuch powstania styczniowego','Ogłoszenie Cesarstwa Niemieckiego'],n:5,
       help:'Szukana kolejność dat: 1815, 1830, 1848, 1863, 1871. Zjednoczenie Niemiec jest ostatnie.',
       fact:'1815 → 1830 → 1848 → 1863 → 1871. Pomiędzy początkami powstań listopadowego i styczniowego minęły ponad 32 lata.'},
      {type:'wire',name:'Bęben XX wieku',task:'Przypnij daty do kart. Dwie z nich różnią się zaledwie o rok.',
       clue:'Najpierw wybuchła wojna, cztery lata później Polska odzyskała niepodległość. Rok później podpisano traktat. Bitwa Warszawska była następna.',
       pairs:[['Wybuch I wojny światowej','1914'],['Odzyskanie niepodległości przez Polskę','1918'],['Podpisanie traktatu wersalskiego','1919'],['Bitwa Warszawska','1920']],
       help:'Osią jest 11 listopada 1918 r. Traktat wersalski podpisały Niemcy i państwa zwycięskie w czerwcu następnego roku.',
       fact:'1914 → 1918 → 1919 → 1920. Zakończenie działań wojennych na froncie zachodnim poprzedziło podpisanie traktatu.'}
    ]
  },
  {
    key:'final',subject:'Finał',title:'Latarnia Meridian',lead:'Wszystkie stacje są połączone. Wyprowadź statek z mgły i nadaj ostatni meldunek.',
    steps:[
      {type:'helm',name:'Ster we mgle',task:'Obróć ster zgodnie z hasłem z mapy. Potem skręć o 90° w prawo i o 45° w lewo. Ustaw tylko końcowy kurs.',
       clue:'Róża wiatrów: N to północ, E to wschód, S to południe, W to zachód. Jedno kliknięcie zmienia kurs o 45°.',
       help:'Po pierwszym skręcie płyniesz na wschód. Cofnij się o jedno pole w stronę północy.',
       fact:'Z północy w prawo o 90° to wschód. Po skręcie o 45° w lewo płyniesz na północny wschód, kursem 045°.'},
      {type:'radio',name:'Ostatni meldunek',task:'Połącz port z załogą. W pierwszej wiadomości użyj Past Simple, w drugiej Present Perfect.',
       clue:'Wypłynęliśmy wczoraj. Właśnie dotarliśmy do latarni. Wróć do różnicy między datą z przeszłości a aktualnym skutkiem.',
       phrases:[['We ',' the harbour yesterday.',['left','have left','leaved']],['We ',' at the lighthouse.',['have just arrived','just arrive','has just arrived']]],
       help:'Leave to czasownik nieregularny. „We” wymaga „have”, nie „has”.',
       fact:'We left the harbour yesterday. We have just arrived at the lighthouse.'}
    ]
  }
];
