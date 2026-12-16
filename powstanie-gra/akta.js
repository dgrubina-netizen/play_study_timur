'use strict';
// Materiał oryginalny. Napisy i skróty są stworzone do gry; cytaty oznaczono.
const cases = [
{
  title:'Trzy adresy', station:'Kantor', token:'Ł',
  note:'Jeszcze przed 1863 rokiem w różnych zaborach Polacy wzmacniali gospodarkę, oświatę i instytucje. W Wielkopolsce wspólna praca różnych grup społecznych nosiła nazwę pracy organicznej.',
  tasks:[
  {type:'sort',title:'Adresy zatarte przez śnieg',job:'Odczytaj trzy karty. Przybij każdej stempel właściwego zaboru.',
   sheet:'Poznań: polskie firmy i kluby spotykają się w Bazarze. Warszawa: po klęsce Rosji w wojnie krymskiej trwa odwilż posewastopolska. Galicja: Agenor Gołuchowski wprowadza Polaków do urzędów.',
   bins:['Pruski','Rosyjski','Austriacki'],
   pieces:['Towarzystwo Rolnicze w Warszawie','Bazar w Poznaniu','Polonizacja urzędów w Galicji'],
   key:[1,0,2],hint:'Połącz miasto z jego regionem: Poznań to Wielkopolska, Warszawa to Królestwo Polskie, Kraków i Lwów to Galicja.',
   why:'Poznań leżał w zaborze pruskim, Warszawa w rosyjskim, Galicja w austriackim. Nie każda zmiana zaczynała się w Warszawie.'},
  {type:'sort',title:'Kto zostawił ten ślad?',job:'W katalogu nazwiska odpadły od zdjęć. Wybierz właściwego działacza dla każdego opisu.',
   sheet:'Na odwrocie: Cegielski był przemysłowcem, Marcinkowski współtwórcą miejsca spotkań przedsiębiorców, Chłapowski upowszechniał nowoczesne gospodarowanie na roli.',
   bins:['Dezydery Chłapowski','Karol Marcinkowski','Hipolit Cegielski'],
   pieces:['Fabryka maszyn rolniczych','Pokaz nowoczesnej uprawy ziemi','Poznański Bazar'],key:[2,0,1],
   hint:'Maszyny trzeba wyprodukować, na polu można pokazać nowe metody, a do spotkania przedsiębiorców potrzeba wspólnego miejsca.',
   why:'To trzy części pracy organicznej: rozwój przemysłu, rolnictwa i współpracy społecznej.'}],
  revisit:['W folderze „Praca organiczna” ktoś zostawił trzy notatki. Wyjmij tę niepasującą.',['Wspólne miejsce spotkań kupców','Przymusowy pobór do armii','Upowszechnianie lepszych metod uprawy'],1,'Branka była decyzją władz, nie pracą na rzecz wspólnej gospodarki.']
},
{
  title:'Głosy ulicy',station:'Drukarnia',token:'M',
  note:'Rewolucja moralna to manifestacje, pieśni, nabożeństwa i symbole patriotyczne. Represje podsycały sprzeciw. Czerwoni, biali i Wielopolski różnili się w ocenie tego, co należało zrobić.',
  tasks:[
  {type:'order',title:'Złóż rozciętą kronikę',job:'Ułóż cztery paski od najwcześniejszego. Dotknij raz, by włożyć pasek, drugi raz, by go wyjąć.',
   sheet:'Najpierw, w 1860 roku, Warszawa zobaczyła pierwsze manifestacje. Rozwiązanie Towarzystwa Rolniczego wywołało protest na placu Zamkowym. Po krwawych wydarzeniach w 1861 roku wrócił stan wojenny.',
   pieces:['Rozpoczynają się manifestacje patriotyczne','Rozwiązano Towarzystwo Rolnicze','8 kwietnia 1861 r. władze krwawo tłumią protest','Wprowadzono ponownie stan wojenny'],
   hint:'Nie myl pierwszych manifestacji z protestem wywołanym rozwiązaniem Towarzystwa.',
   why:'Pokojowe wyrażanie patriotyzmu i represje poprzedziły wybuch powstania. Ograniczenia zgromadzeń przeniosły część aktywności do kościołów.'},
  {type:'sort',title:'Trzy głosy w redakcji',job:'Kto mógł tak myśleć? Podpisz pięć anonimowych stanowisk. Każdego stempla można użyć kilka razy.',
   sheet:'Rekonstrukcje, nie cytaty. Czerwoni: Dąbrowski, szybkie działanie i reformy. Biali: Zamoyski i Kronenberg, przygotowanie zrywu i pomoc Zachodu. Wielopolski: ugoda z carem.',
   bins:['Czerwoni','Biali','Wielopolski'],
   pieces:['Najpierw trzeba się przygotować i pozyskać Francję oraz Wielką Brytanię.','Potrzebujemy reform dzięki porozumieniu z carem.','Nie zwlekajmy z powstaniem. Chłopi powinni dostać ziemię.','Popieramy stanowisko Jarosława Dąbrowskiego.','Najpierw odszkodowanie dla ziemian, potem uwłaszczenie.'],
   key:[1,2,0,0,1],hint:'Biali nie odrzucali zrywu na zawsze. Z rozpoczęciem walk chcieli poczekać, a zmianę własności ziemi wiązali z wcześniejszą rekompensatą.',
   why:'Biali początkowo chcieli zaczekać, lecz w marcu 1863 roku dołączyli do powstania. Ugoda z carem to inny program.'}],
  revisit:['Przy nazwisku Zamoyskiego widnieje dopisek. Wskaż trafny.',['Przygotowania przed zrywem','Ugoda z carem jako program','Natychmiastowy zryw bez czekania na zagranicę'],0,'Zamoyski należał do białych; nie myl ostrożności z ugodą Wielopolskiego.']
},
{
  title:'Pechowa decyzja',station:'Zegar',token:'O',
  note:'Branka miała osłabić konspirację. Wywołała jednak pośpiech wśród jej członków, którzy obawiali się przymusowego wcielenia do armii rosyjskiej. Powstanie wybuchło 22 stycznia 1863 roku.',
  tasks:[
  {type:'order',title:'Plan i niezamierzony skutek',job:'Z pięciu pasków wybierz cztery tworzące jeden łańcuch przyczyn i skutków. Zacznij od konspiracji.',
   sheet:'Wielopolski zabiegał o reformy szkolnictwa i równouprawnienie Żydów, a zarazem był przeciwnikiem spisków. Zaproponował brankę: nadzwyczajny przymusowy pobór do armii rosyjskiej wymierzony w młodzież związaną z konspiracją.',
   pieces:['Czerwoni rozwijają konspirację','Władze zarządzają brankę','Członkom konspiracji grozi pobór','Czerwoni przyspieszają wybuch powstania','Car wydaje ukaz o uwłaszczeniu w Królestwie'],n:4,
   hint:'Ukaz o ziemi jest późniejszy: wydano go w trakcie powstania. Co skłoniło czerwonych do pośpiechu?',
   why:'Branka była bezpośrednim impulsem. Wcześniejsze represje i dążenie do niepodległości to szersze przyczyny.'},
  {type:'dial',title:'Uruchom datownik',job:'Odtwórz datę wybuchu powstania. Przestaw pierścienie i przyłóż datownik do dokumentu.',
   sheet:'Oderwany fragment kartki z kalendarza: „Rok po objęciu przez Wielopolskiego kierownictwa administracji cywilnej w 1862 r. Trzy pełne tygodnie od początku roku już minęły. Właśnie zaczyna się kolejny dzień”. To wskazówka z gry.',
   wheels:[['8','14','22','2'],['mar','sty','kwi','lut'],['1861','1862','1863','1864']],key:[2,1,2],
   hint:'Rok po 1862, w pierwszym miesiącu. Trzy tygodnie to 21 dni. Ustaw dzień następny.',
   why:'22 stycznia 1863 roku ogłoszono manifest i rozpoczęło się powstanie styczniowe. 2 marca 1864 roku to zupełnie inna decyzja.'}],
  revisit:['Do wykresu „przyczyna bezpośrednia” dodaj jeden opis.',['Odwilż po wojnie krymskiej','Ukaz carski o ziemi','Groźba branki wymierzonej w spiskowców'],2,'Czerwoni przyspieszyli zryw, bo pobór zagrażał ich organizacji.']
},
{
  title:'Czyja obietnica?',station:'Archiwum',token:'C',
  note:'22 stycznia 1863 roku Komitet Centralny Narodowy wystąpił jako Tymczasowy Rząd Narodowy. Ogłosił równość obywateli i uwłaszczenie chłopów. Tekst decyzji sam w sobie nie dowodzi jej wykonania w każdej wsi.',
  tasks:[
  {type:'audit',title:'Oddziel źródło od domysłu',job:'Zostaw tylko twierdzenia bezpośrednio potwierdzone przez dokument. Skreśl dwa pozostałe.',
   sheet:'Manifest Tymczasowego Rządu Narodowego, 22 I 1863 r. Fragment: „bez różnicy wiary i rodu, pochodzenia i stanu, wolnymi i równymi obywatelami kraju”. Dalej wzywa narody Polski, Litwy i Rusi; zapowiada własność ziemi dla dotychczasowych użytkowników i odszkodowanie dla właścicieli ze środków państwa (parafraza).',
   pieces:['Manifest mówi o równości obywateli.','Wszystkie wsie od razu zrealizowały reformę.','Dotychczasowych właścicieli miało wynagrodzić państwo.','Po przeczytaniu manifestu większość chłopów dołączyła do powstania.','Wezwanie nie ograniczało się do Polski.'],
   key:[1,3],hint:'Sprawdź, co ogłoszono, a czego nie zmierzono. Czy manifest podaje liczbę osób, które później spełniły jego wezwanie?',
   why:'Deklaracja pozwala ustalić zamierzenia. Do ustalenia rzeczywistych skutków potrzebne byłyby inne źródła, na przykład dokumenty z konkretnych wsi.'},
  {type:'sort',title:'Do której szuflady?',job:'Uporządkuj pozostałości po tajnym państwie. Dokąd trafi każdy dokument?',
   sheet:'W Warszawie pracował Rząd Narodowy. Podziemna organizacja miała własną pocztę i prasę, zajmowała się finansami oraz zabiegała o uznanie i wsparcie poza krajem.',
   bins:['Poczta','Prasa','Finanse','Dyplomacja'],
   pieces:['Rachunek z zestawieniem wpływów','Notatka ze spotkania z przedstawicielem obcego państwa','Pierwsza strona nowego numeru gazety','Potwierdzenie doręczenia listu'],key:[2,3,1,0],
   hint:'Pomyśl, kto przekazuje list, kto wydaje gazetę, kto liczy środki, a kto rozmawia z zagranicą.',
   why:'Własne instytucje pozwalają mówić o państwie podziemnym, chociaż powstańcy nie kontrolowali dużego miasta.'}],
  revisit:['Czy zapis o równości dowodzi, że wszyscy poparli powstanie?',['Tak, jeśli podpisano manifest','Nie. Program i reakcja ludzi to dwie różne rzeczy.','Tak, bo manifest występował w imieniu narodu'],1,'Do ustalenia skali poparcia trzeba innych świadectw.']
},
{
  title:'Legenda zniknęła',station:'Kreślarnia',token:'H',
  note:'Powstanie objęło Królestwo Polskie, Litwę i ziemie białoruskie. Wsparcie płynęło również z innych zaborów. Walki miały głównie charakter partyzancki. Znaki miejsc starć nie wyznaczają ciągłego frontu.',
  tasks:[
  {type:'map',title:'Przywróć znaki na mapie',job:'Dotknij trzech pól należących do obszaru walk opisanego w lekcji. Nie zaznaczaj zaborów, skąd napływała pomoc.',
   sheet:'Szkic, nie mapa granic. Zachód: zabór pruski. Południe: Galicja pod władzą Austrii. Powstanie objęło ziemie pod władzą cara, w tym Królestwo Polskie. Zobacz, co leży dalej na północny wschód i wschód.',
   pieces:['Prusy','Królestwo Polskie','Litwa','Ziemie białoruskie','Galicja'],key:[1,2,3],
   hint:'Królestwo Polskie oraz dwa obszary na wschód i północny wschód od niego. Galicja i zabór pruski to tu zaplecze pomocy.',
   why:'Zasięg walk to nie to samo co zasięg poparcia. Ochotnicy pomagali także z terenów, na których nie toczyło się powstanie.'},
  {type:'audit',title:'Nieistniejąca linia',job:'Na marginesie ktoś dopisał cztery zdania. Skreśl dwa, które błędnie interpretują rozproszone znaki.',
   sheet:'Na schemacie z lekcji miejsca potyczek oznaczono krzyżykami. Są m.in. pod Węgrowem, Małogoszczem, Staszowem i Żyrzynem. Powstańcy działali w wielu niewielkich oddziałach. Nie utrzymali dużego miasta ani ważnej części kraju.',
   pieces:['Krzyżyk informuje o starciu, niekoniecznie o zwycięstwie.','Połączenie krzyżyków wyznaczy dokładną linię frontu.','Każdy krzyżyk oznacza miasto trwale kontrolowane przez powstańców.','Rozproszenie miejsc starć pasuje do opisu wojny partyzanckiej.'],
   key:[1,2],hint:'Jeden symbol mówi tylko o tym, co wyjaśnia legenda. Nie da się wyczytać z niego ani wyniku walki, ani stałej granicy.',
   why:'Wojna partyzancka to m.in. działania rozproszonych oddziałów. Lokalne sukcesy nie oznaczały trwałego opanowania terytorium.'}],
  revisit:['Na mapie przy Węgrowie widnieje znak starcia. Co z tego wynika?',['Wiemy jedynie, że doszło tam do walki.','Znamy wynik walki.','Znamy czas utrzymania miasta.'],0,'Znaczenie znaku wynika z legendy, nie z naszych założeń.']
},
{
  title:'Ostatnia karta',station:'Gabinet',token:'P',
  note:'Mierosławski, Langiewicz i Traugutt sprawowali władzę w różnych chwilach powstania. Przewaga wojsk carskich, brak militarnej pomocy państw zachodnich i niedostateczne poparcie wsi były różnymi przyczynami klęski.',
  tasks:[
  {type:'order',title:'Czy ten kalendarz się kończy?',job:'Ułóż pięć kart według czasu. Nie wyrzucaj tej, która wykracza poza podręcznikowe lata 1863–1864.',
   sheet:'Ludwik Mierosławski był pierwszym dyktatorem. W marcu 1863 r. władzę na krótko objął Marian Langiewicz. Jesienią kierownictwo przejął Romuald Traugutt. Został zatrzymany w kwietniu następnego roku. Oddział ks. Stanisława Brzóski przetrwał dłużej.',
   pieces:['Mierosławski zostaje pierwszym dyktatorem','Dyktaturę obejmuje Langiewicz','Traugutt przejmuje kierownictwo','Aresztowanie Traugutta','Wiosną 1865 r. kończą się walki oddziału Brzóski'],
   hint:'Dwaj pierwsi sprawowali władzę krótko, trzeci kierował powstaniem do aresztowania. Rok 1865 odnosi się do jednego oddziału.',
   why:'Większość walk wygasła w 1864 r. Traugutt został stracony w Warszawie. Na Podlasiu oddział Brzóski działał jeszcze wiosną następnego roku.'},
  {type:'sort',title:'Przekreśl zbyt łatwy wniosek',job:'Oceń każdy wniosek na podstawie dwóch relacji. Przyłóż stempel „wynika” lub „nie wynika”.',
   sheet:'A. W powstaniu uczestniczyli ochotnicy z innych krajów, także z Francji. B. Nie nadeszła oczekiwana wojskowa pomoc państw zachodnich. Armia carska miała znaczną przewagę, a poparcie wsi było ograniczone.',
   bins:['Wynika','Nie wynika'],pieces:['Cudzoziemcy pomagali osobiście.','Francja przysłała regularną armię.','Wszyscy chłopi odmówili pomocy.','Na klęskę wpłynęło kilka czynników.'],key:[0,1,1,0],
   hint:'Ochotnik to nie państwo. Ograniczone poparcie nie oznacza, że nikt nie poparł zrywu.',
   why:'Pomoc pojedynczych ludzi i oficjalna interwencja państwa to nie to samo. Zbyt mocne słowa, np. „wszyscy”, zmieniają sens źródła.'}],
  revisit:['Znajdujesz list francuskiego ochotnika. Jaki podpis jest uzasadniony?',['Francja jako państwo przystąpiła do wojny.','Rząd w Paryżu przysłał wojsko.','W walkach uczestniczył ochotnik z Francji.'],2,'List jednego człowieka nie dowodzi decyzji rządu.']
},
{
  title:'Skreślona granica',station:'Czytelnia',token:'O',
  note:'Represje, w tym zsyłki na Syberię, dotykały rodzin. Po klęsce Królestwo Polskie straciło resztki autonomii. Wcześniej, jeszcze w czasie powstania, car wydał 2 marca 1864 r. własny ukaz uwłaszczeniowy.',
  tasks:[
  {type:'sort',title:'Kogo dotknęła strata?',job:'Rozdziel ślady represji. Czy wpis odnosi się do człowieka, majątku czy samodzielności instytucji?',
   sheet:'Zsyłki rozdzielały rodziny. Konfiskata oznaczała odebranie własności. Autonomia to ograniczona samodzielność w sprawach wewnętrznych. Represje zaczęły się już podczas walk; likwidacja resztek autonomii była skutkiem klęski.',
   pieces:['Utrata samodzielności władz Królestwa','Zesłanie na Syberię','Konfiskata dóbr rodzinnych','Aresztowanie uczestnika zrywu'],
   bins:['Człowiek','Majątek','Instytucje'],key:[2,0,1,0],
   hint:'Pomyśl, kogo lub czego bezpośrednio dotyczy wpis. Zmiana praw całego Królestwa nie jest karą dla jednej osoby.',
   why:'Podczas sprawdzianu warto podać po jednym przykładzie z dwóch poziomów: los jednostki i sytuacja całego Królestwa.'},
  {type:'dial',title:'Drugi odcisk',job:'Ustaw datownik na dzień wydania ukazu Aleksandra II o uwłaszczeniu w Królestwie Polskim.',
   sheet:'Karta B: car wydał ukaz w drugim dniu trzeciego miesiąca, rok po wybuchu powstania. Chłopi w Królestwie mieli odtąd posiadać ziemię na własność. Zmniejszało to szanse powstańców na zdobycie szerszego poparcia wsi.',
   wheels:[['22','2','8','14'],['sty','kwi','mar','lut'],['1863','1865','1861','1864']],key:[1,2,3],
   hint:'„Trzeci miesiąc” oznacza marzec. Powstanie wybuchło w 1863 roku. Nie szukasz daty manifestu.',
   why:'2 marca 1864 r. to ukaz cara. Władzom powstańczym trudniej było pozyskać chłopów za pomocą obietnicy, którą realizował ich przeciwnik.'}],
  revisit:['Co zmieniło się w całym Królestwie po klęsce?',['Rozpoczęła się branka.','Zlikwidowano resztki autonomii.','Car po raz pierwszy objął tron.'],1,'Branka poprzedzała powstanie. Po klęsce zlikwidowano to, co pozostało z samodzielności Królestwa.']
},
{
  title:'Druga pieczęć',station:'Sala wystawy',
  note:'22 I 1863: władze powstańcze chciały zdobyć poparcie chłopów. 2 III 1864: car chciał osłabić szanse powstańców na to poparcie. To dwie decyzje o ziemi, nie jeden dokument z błędną datą.',
  tasks:[
  {type:'code',title:'Otwórz gablotę',job:'Z liter z siedmiu pieczęci ułóż odpowiedź na pytanie. Każdego żetonu użyj raz.',
   sheet:'Komu miała przypaść użytkowana ziemia? Użyj rzeczownika w celowniku, w liczbie mnogiej. Zwróć uwagę na dwie litery O.',
   pieces:['C','H','Ł','O','P','O','M'],
   hint:'Nazwij grupę ludzi uprawiających ziemię. Nie „kto?”, lecz „komu?”.',
   why:'Chłopom. Uwłaszczenie dawało prawo własności do ziemi. Zamiana pańszczyzny na czynsz oznaczała natomiast zmianę rodzaju powinności.'},
  {type:'sort',title:'Dwa opisy, dwie pieczęcie',job:'W gablocie zostało sześć etykiet. Skieruj każdą do dokumentu A albo B. Przywróć daty, autorów i ich różne cele.',
   sheet:'A. Manifest z początków powstania i towarzyszące mu dekrety. B. Ukaz carski wydany, kiedy powstanie jeszcze trwało. Czy to możliwe, że oba akty dotyczyły uwłaszczenia?',
   pieces:['2 marca 1864 r.','Tymczasowy Rząd Narodowy','Pozyskanie chłopów dla zrywu','Aleksander II','22 stycznia 1863 r.','Ograniczenie poparcia wsi dla powstania'],
   bins:['A · Manifest i dekrety','B · Ukaz carski'],key:[1,0,0,1,0,1],
   hint:'Powstańcy ogłosili swoją decyzję w dniu rozpoczęcia zrywu. Car zrobił to później. Obydwie strony zabiegały o poparcie tej samej grupy.',
   why:'Oba dokumenty dotyczą uwłaszczenia, ale ogłosiły je przeciwne strony. Różne daty nie oznaczają błędu w katalogu.'}]
}
];
