const biologyRows = {
  blood: `
Co jest płynną częścią krwi?|Osocze|Hemoglobina|Płytki krwi|Erytrocyty|Osocze składa się głównie z wody i przenosi rozpuszczone substancje, np. składniki odżywcze.
Które komórki transportują większość tlenu we krwi?|Erytrocyty|Leukocyty|Płytki krwi|Komórki ściany tętnicy|Erytrocyty zawierają hemoglobinę, która wiąże tlen.
Który składnik bierze udział w obronie przed drobnoustrojami?|Leukocyty|Erytrocyty|Płytki krwi|Hemoglobina|Leukocyty to krwinki białe. Różne ich rodzaje pełnią różne funkcje obronne.
Który składnik tworzy czop w miejscu uszkodzenia naczynia?|Płytki krwi|Krwinki czerwone|Przeciwciała|Hemoglobina|Płytki gromadzą się przy uszkodzeniu. Podczas krzepnięcia sieć fibryny wzmacnia powstający skrzep.
Jakiego składnika nie ma dojrzały erytrocyt człowieka?|Jądra komórkowego|Hemoglobiny|Błony komórkowej|Cytoplazmy|Dojrzały erytrocyt człowieka nie ma jądra. Błona, cytoplazma i zawarta w niej hemoglobina pozostają.
Jak hemoglobina pomaga erytrocytom?|Odwracalnie wiąże tlen|Tworzy zastawki|Rozkłada płytki|Przepompowuje osocze|Hemoglobina wiąże tlen w płucach i może oddać go w tkankach.
Po co powstaje skrzep po skaleczeniu?|Ogranicza utratę krwi|Przyspiesza obieg płucny|Zwiększa liczbę erytrocytów|Zmienia grupę krwi|Skrzep pomaga uszczelnić uszkodzone miejsce.
Na czym opiera się podział na grupy A, B, AB i 0?|Na obecności antygenów A i B na erytrocytach|Na liczbie płytek|Na ilości hemoglobiny|Na ciśnieniu krwi|A oznacza obecność antygenu A, B antygenu B, AB obu, a 0 brak obu tych antygenów.
Która grupa w układzie AB0 ma na erytrocytach oba antygeny A i B?|AB|A|B|0|AB oznacza jednoczesną obecność antygenów A i B.
Co w podstawowym szkolnym ujęciu oznacza Rh+?|Obecność antygenu D na erytrocytach|Obecność obu antygenów A i B|Więcej leukocytów|Brak hemoglobiny|Rh i AB0 to różne układy grupowe. Rh+ zwykle oznacza obecność antygenu D.
Dlaczego przed przetoczeniem sprawdza się zgodność krwi?|Niezgodność może wywołać reakcję odpornościową|Każda osoba ma inny kolor krwi|Krew dawcy zmienia grupę po pobraniu|Grupa zależy od tętna|Przeciwciała mogą reagować z antygenami na przetaczanych krwinkach. Dlatego zgodność ocenia personel medyczny.
Co pomaga krwi rozprowadzać ciepło?|Jej przepływ między narządami i skórą|Zamykanie wszystkich tętnic|Tylko obecność płytek|Brak osocza|Płynąca krew przenosi ciepło z miejsc, w których powstaje, do innych części organizmu.
Który wynik morfologii bezpośrednio informuje o stężeniu białka przenoszącego tlen?|HGB|PLT|WBC|Liczba oddechów|HGB oznacza hemoglobinę. PLT to płytki, a WBC to krwinki białe. Wyniki kliniczne ocenia się w kontekście wieku i zakresów laboratorium.
Dlaczego oddawanie krwi jest potrzebne?|Z jej składników korzystają m.in. osoby po dużej utracie krwi i w trakcie leczenia|Zastępuje badanie zgodności krwi|Pozwala zmienić grupę krwi biorcy|Oddaną krew przechowuje się bezterminowo|Krwiodawstwo zapewnia dostęp do składników krwi. Mają one ograniczony czas przechowywania.
`,
vessels: `
Jak rozpoznać tętnicę po kierunku przepływu?|Krew płynie nią od serca|Krew płynie nią do serca|Krew zawsze przepływa tylko w płucach|Krew w niej się nie porusza|Nazwa tętnica mówi o kierunku. Nawet tętnice płucne, które niosą krew ubogą w tlen, prowadzą ją od serca.
Jak rozpoznać żyłę po kierunku przepływu?|Krew płynie nią do serca|Krew płynie nią od serca|Płynie nią tylko osocze|Przepływ zachodzi wyłącznie w skórze|Żyła prowadzi krew do serca. Żyły płucne niosą krew bogatą w tlen.
Gdzie zachodzi wymiana substancji między krwią a tkankami?|W naczyniach włosowatych|W aorcie|W żyle głównej|W zastawkach|Ściana naczynia włosowatego jest bardzo cienka i umożliwia wymianę substancji.
Po co niektóre żyły mają zastawki?|Zapobiegają cofaniu się krwi|Wytwarzają krwinki|Więcej natleniają krew|Zwiększają grubość wszystkich żył|Zastawki żylne wspomagają jednokierunkowy przepływ, np. w kończynach.
Dlaczego ściany dużych tętnic są grube i sprężyste?|Krew dociera tam pod stosunkowo wysokim ciśnieniem|Zachodzi tam główna wymiana tlenu z tkankami|Tętnice wytwarzają płytki|Ich zadaniem jest filtrowanie limfy|Ściana tętnicy wytrzymuje zmiany ciśnienia związane z pracą serca.
Które naczynie ma ścianę z pojedynczej warstwy komórek śródbłonka?|Naczynie włosowate|Aorta|Żyła główna|Tętnica płucna|Cienka warstwa śródbłonka skraca drogę, jaką pokonują wymieniane substancje.
Jak mięśnie nóg pomagają krwi wrócić do serca?|Uciskają żyły podczas ruchu|Zamieniają żyły w tętnice|Wytwarzają zastawki podczas wysiłku|Zatrzymują przepływ w naczyniach włosowatych|Skurcze mięśni uciskają żyły. Zastawki ograniczają cofanie się krwi.
Które naczynie odprowadza krew bezpośrednio z lewej komory?|Aorta|Żyła główna dolna|Żyła płucna|Naczynie włosowate|Aorta to główna tętnica dużego obiegu.
Jak zwykle zmienia się ciśnienie od tętnic do żył?|Spada|Wzrasta bez przerwy|Jest wszędzie takie samo|Zależy wyłącznie od ilości tlenu|Ciśnienie spada w czasie przepływu przez układ naczyń. W żyłach jest niższe niż w dużych tętnicach.
Co oznacza, że układ krwionośny człowieka jest zamknięty?|Krew krąży w sercu i naczyniach|Tlen nie dociera do komórek|Naczynia nie łączą się z sercem|Krew płynie tylko przez połowę serca|Krew pozostaje w sieci naczyń i jamach serca. Substancje mogą przechodzić przez ściany naczyń włosowatych.
`,
heart: `
Ile jam ma serce człowieka?|Cztery|Dwie|Trzy|Sześć|Serce ma prawy i lewy przedsionek oraz prawą i lewą komorę.
Gdzie trafia krew z żył głównych?|Do prawego przedsionka|Do lewej komory|Do lewego przedsionka|Bezpośrednio do prawej komory|Żyły główne doprowadzają krew z organizmu do prawego przedsionka.
Która jama przyjmuje krew z żył płucnych?|Lewy przedsionek|Prawy przedsionek|Prawa komora|Lewa komora|Krew bogata w tlen wraca z płuc żyłami płucnymi do lewego przedsionka.
Która jama wypycha krew do płuc?|Prawa komora|Prawy przedsionek|Lewy przedsionek|Lewa komora|Prawa komora pompuje krew do pnia płucnego, który rozdziela się na tętnice płucne.
Która jama wypycha krew do aorty?|Lewa komora|Prawa komora|Lewy przedsionek|Prawy przedsionek|Lewa komora tłoczy krew pod ciśnieniem do obiegu ustrojowego.
Która jama serca ma najgrubszą ścianę?|Lewa komora|Prawy przedsionek|Lewy przedsionek|Prawa komora|Lewa komora wytwarza ciśnienie potrzebne do przepływu krwi przez obieg obejmujący całe ciało.
Jaka jest główna rola zastawek serca?|Zapobiegają cofaniu się krwi|Wytwarzają tlen|Rozdzielają aortę na naczynia włosowate|Filtrują krew|Zastawki otwierają się i zamykają wraz ze zmianami ciśnienia, kierując przepływem.
Jaka zastawka znajduje się między prawym przedsionkiem a prawą komorą?|Trójdzielna|Dwudzielna|Aortalna|Zastawka pnia płucnego|Zastawka trójdzielna leży po prawej stronie, a dwudzielna po lewej.
Jaka zastawka znajduje się między lewym przedsionkiem a lewą komorą?|Dwudzielna|Trójdzielna|Aortalna|Zastawka pnia płucnego|Zastawkę dwudzielną nazywa się również mitralną.
Co oddziela prawą stronę serca od lewej?|Przegroda|Aorta|Zastawka dwudzielna|Osocze|Przegroda oddziela obie strony i zapobiega mieszaniu się krwi między nimi w zdrowym sercu.
Co dostarcza tlen mięśniowi sercowemu?|Naczynia wieńcowe|Tylko krew wewnątrz komór|Zastawki żylne nóg|Układ limfatyczny|Mięsień sercowy otrzymuje tlen i składniki odżywcze z krwi płynącej tętnicami wieńcowymi.
Gdzie znajduje się serce?|W klatce piersiowej między płucami|W jamie brzusznej pod żołądkiem|W prawym płucu|W szyi|Serce leży między płucami, a jego koniuszek jest skierowany w lewo.
Co stałoby się przy nieszczelnej zastawce dwudzielnej w czasie skurczu lewej komory?|Część krwi mogłaby wrócić do lewego przedsionka|Krew cofałaby się z aorty do lewej komory|Krew z prawej komory trafiałaby do aorty|Krew z prawego przedsionka cofałaby się do płuc|Dwudzielna leży między lewymi jamami. W czasie skurczu komory powinna zamknąć drogę powrotną do przedsionka.
Które zastawki zapobiegają cofaniu się krwi z aorty i pnia płucnego do komór?|Zastawki półksiężycowate|Zastawki w żyłach nóg|Zastawka dwudzielna i trójdzielna|Zastawki między przedsionkami|Zastawki półksiężycowate znajdują się przy wyjściach z komór i zamykają się, gdy krew próbowałaby się cofnąć.
Jaka jest kolejność faz w szkolnym modelu, zaczynając od skurczu przedsionków?|Skurcz przedsionków → skurcz komór → rozkurcz obu|Skurcz przedsionków → rozkurcz obu → skurcz komór|Skurcz przedsionków → jednoczesny skurcz wszystkich jam → skurcz komór|Skurcz komór → rozkurcz obu → skurcz przedsionków|Przedsionki dopełniają komory, potem komory wyrzucają krew. W fazie rozkurczu obie pary jam są rozluźnione.
`,
circulation: `
Gdzie zaczyna się obieg płucny?|W prawej komorze|W lewym przedsionku|W lewej komorze|W prawym przedsionku|Z prawej komory krew jest tłoczona do płuc.
Gdzie kończy się obieg płucny?|W lewym przedsionku|W prawej komorze|W prawym przedsionku|W lewej komorze|Żyły płucne prowadzą krew z płuc do lewego przedsionka.
Gdzie zaczyna się obieg ustrojowy?|W lewej komorze|W lewym przedsionku|W prawej komorze|W prawym przedsionku|Lewa komora tłoczy krew do aorty.
Gdzie kończy się obieg ustrojowy?|W prawym przedsionku|W lewej komorze|W lewym przedsionku|W prawej komorze|Żyły główne doprowadzają krew z tkanek do prawego przedsionka.
Który zapis pokazuje mały obieg?|Prawa komora → płuca → lewy przedsionek|Lewa komora → płuca → prawy przedsionek|Prawy przedsionek → płuca → prawa komora|Lewa komora → tkanki → prawy przedsionek|Mały obieg prowadzi z prawej komory przez płuca do lewego przedsionka.
Który zapis pokazuje duży obieg?|Lewa komora → tkanki ciała → prawy przedsionek|Prawa komora → tkanki ciała → lewy przedsionek|Lewa komora → płuca → prawy przedsionek|Lewy przedsionek → płuca → prawa komora|Duży obieg zaczyna się w lewej komorze i kończy w prawym przedsionku.
Jaką krew transportują tętnice płucne?|Ubogą w tlen, od serca do płuc|Bogatą w tlen, od płuc do serca|Bogatą w tlen, od serca do tkanek|Ubogą w tlen, od płuc do serca|To tętnice, bo krew płynie od serca. Natlenienie wzrasta dopiero w płucach.
Jaką krew transportują żyły płucne?|Bogatą w tlen, z płuc do serca|Ubogą w tlen, z serca do płuc|Bogatą w tlen, z serca do tkanek|Ubogą w tlen, z tkanek do serca|To żyły, bo doprowadzają krew do serca. Krew natleniła się w płucach.
Co dzieje się z gazami w naczyniach włosowatych płuc?|Krew pobiera tlen i oddaje dwutlenek węgla|Krew pobiera dwutlenek węgla i oddaje tlen|Krew nie wymienia gazów|Tlen przechodzi z krwi do pęcherzyków jako główny kierunek|W płucach tlen przechodzi z pęcherzyków do krwi, a dwutlenek węgla z krwi do pęcherzyków.
Co dzieje się z gazami w większości tkanek?|Krew oddaje tlen i odbiera dwutlenek węgla|Krew pobiera tlen z mięśni i oddaje im dwutlenek węgla|Krew zmienia grupę|Wymiana zachodzi w zastawkach|Komórki zużywają tlen w oddychaniu komórkowym i wytwarzają dwutlenek węgla.
Jak krew płynie z lewej komory do prawego przedsionka?|Przez aortę, naczynia tkanek i żyły główne|Przez żyły płucne i płuca|Przez tętnice płucne, płuca i aortę|Bezpośrednio przez przegrodę serca|To droga krwi w dużym obiegu. Przegroda nie jest przejściem między jamami.
Jak krew płynie z prawej komory do lewego przedsionka?|Przez tętnice płucne, naczynia włosowate płuc i żyły płucne|Przez aortę i żyły główne|Przez żyły płucne, płuca i tętnice płucne|Przez zastawkę dwudzielną|W małym obiegu tętnice prowadzą od serca, a żyły wracają do serca.
Krwinka wraca z mięśnia nogi żyłą główną dolną. Którędy przejdzie przed dotarciem do płuc?|Prawy przedsionek → prawa komora → tętnice płucne|Lewy przedsionek → lewa komora → tętnice płucne|Prawy przedsionek → prawa komora → żyły płucne|Prawy przedsionek → lewa komora → aorta|Żyła główna prowadzi do prawego przedsionka. Prawa komora tłoczy krew do płuc tętnicami płucnymi.
Krwinka wróciła z płuc do lewego przedsionka. Gdzie trafi bezpośrednio dalej?|Do lewej komory|Do prawej komory|Do aorty z pominięciem komory|Do żyły głównej|Krew przechodzi przez zastawkę dwudzielną do lewej komory. Dopiero stamtąd wypływa do aorty.
Co przedstawia niebieski kolor na typowym schemacie krwiobiegów?|Krew uboższą w tlen|Krew bez hemoglobiny|Wszystkie żyły bez wyjątków|Rzeczywisty kolor ludzkiej krwi żylnej|Niebieski jest umowną barwą. Nawet przy mniejszej zawartości tlenu ludzka krew jest ciemnoczerwona.
`,
practice: `
Co jest tętnem?|Rytmiczne zmiany odczuwalne w tętnicy po skurczach serca|Ilość krwi w ciele|Ciśnienie tylko w żyłach|Liczba płytek we krwi|Tętno można wyczuć np. na nadgarstku, gdy fala ciśnienia rozchodzi się po tętnicy.
Co zwykle dzieje się z tętnem podczas wysiłku?|Rośnie|Zawsze spada do zera|Nie zmienia się nigdy|Zmienia się wyłącznie w czasie snu|Pracujące mięśnie potrzebują więcej tlenu. Serce zwykle bije szybciej, aby zwiększyć przepływ.
Która faza pozwala komorom napełnić się krwią?|Rozkurcz komór|Wyrzut krwi z komór|Skurcz ściany tętnicy|Zamykanie wszystkich żył|Podczas rozkurczu komory się rozluźniają i napełniają krwią z przedsionków.
Co robią komory podczas skurczu?|Wypychają krew do tętnic|Pobierają krew z tętnic|Wytwarzają leukocyty|Zatrzymują przepływ w całym ciele|Prawa komora tłoczy krew w stronę płuc, lewa do aorty.
Co oznacza wyższa liczba w zapisie ciśnienia tętniczego?|Ciśnienie skurczowe|Ciśnienie rozkurczowe|Liczbę oddechów|Liczbę skurczów na dobę|Ciśnienie skurczowe odpowiada szczytowej wartości w tętnicach podczas wyrzutu krwi z serca.
Co oznacza niższa liczba w zapisie ciśnienia tętniczego?|Ciśnienie rozkurczowe|Ciśnienie skurczowe|Stężenie hemoglobiny|Dowolny pomiar bez jednostki|Ciśnienie rozkurczowe to niższa wartość między uderzeniami serca, gdy komory się rozluźniają.
Które zachowanie sprzyja zdrowiu układu krążenia?|Regularna aktywność fizyczna|Palenie papierosów|Unikanie wszelkiego ruchu|Częste spożywanie bardzo słonych przekąsek|Regularny ruch wspiera sprawność serca i naczyń.
Co dzieje się w miażdżycy?|W ścianach tętnic powstają blaszki, które mogą ograniczać przepływ|Wszystkie zastawki zaczynają wytwarzać tlen|Erytrocyty zmieniają się w leukocyty|Tętnice przestają być naczyniami|Zmiany miażdżycowe mogą zwężać tętnice i utrudniać dopływ krwi.
Czego dotyczy zawał serca?|Uszkodzenia mięśnia sercowego wskutek niedokrwienia|Zmiany grupy krwi po wysiłku|Rozkurczu zdrowej komory|Napełniania przedsionków|Przy zawale część mięśnia sercowego nie otrzymuje odpowiedniego dopływu krwi przez naczynia wieńcowe.
Jak porównać wpływ wysiłku na tętno w prostym doświadczeniu?|Zmierzyć tętno u tej samej osoby w spoczynku i tuż po wysiłku|Porównać wyłącznie grupę krwi dwóch osób|Przeprowadzić jeden pomiar bez informacji o wysiłku|Zmierzyć tylko liczbę oddechów|Porównanie przed wysiłkiem i po nim u tej samej osoby pokazuje zmianę tętna po aktywności.
Co może odróżniać niedokrwistość od białaczki?|Niedokrwistość dotyczy zbyt niskiego stężenia hemoglobiny, białaczka jest nowotworem układu krwiotwórczego|Obie oznaczają to samo|Niedokrwistość to wyłącznie podwyższone ciśnienie|Białaczka oznacza wyłącznie za mało żelaza|Niedokrwistość ogranicza zdolność krwi do przenoszenia tlenu. Białaczki obejmują choroby nowotworowe układu krwiotwórczego.
Co oznacza nadciśnienie tętnicze?|Utrzymujące się zbyt wysokie ciśnienie w tętnicach|Każde szybsze bicie serca podczas biegu|Za dużą liczbę płytek po skaleczeniu|Przejście krwi do małego obiegu|Ciśnienie chwilowo zmienia się np. przy ruchu. Rozpoznanie opiera się na prawidłowych pomiarach i ocenie medycznej.
Co zrobić przy silnym krwawieniu z rany, gdy miejsce jest bezpieczne, a w ranie nie tkwi przedmiot?|Mocno uciskać miejsce krwawienia przez opatrunek i wezwać pomoc pod 112|Czekać na zmianę koloru krwi|Co chwilę zdejmować opatrunek|Najpierw mierzyć tętno przez kilka minut|Bezpośredni ucisk ogranicza utratę krwi. Przy silnym krwawieniu wezwij pomoc oraz stosuj się do poleceń dyspozytora.
Który wynik świadczy o większym przyroście tętna po ruchu?|72 → 132 uderzenia na minutę|80 → 110 uderzeń na minutę|90 → 120 uderzeń na minutę|78 → 100 uderzeń na minutę|Porównaj różnice: 60, 30, 30 i 22. Liczy się zmiana względem wartości początkowej.
W ramach pomiaru naliczono 18 uderzeń w 15 sekund. Ile to uderzeń na minutę przy równym rytmie?|72|18|36|90|W minucie mieszczą się cztery odcinki po 15 sekund. Mnożymy 18 × 4.
W zadaniu podano ciśnienie 118/76 mm Hg. Jak odczytać wynik?|118 to skurczowe, 76 to rozkurczowe|76 to skurczowe, 118 to rozkurczowe|118 to tętno, 76 to ciśnienie skurczowe|Obie liczby to tętno przed wysiłkiem i po nim|Pierwsza liczba to ciśnienie skurczowe, druga rozkurczowe. Jednostka mm Hg dotyczy ciśnienia, nie tętna.
`
};

const biologyQuestions = Object.entries(biologyRows).flatMap(([topic, rows]) =>
  rows.trim().split('\n').map((row, index) => {
    const [prompt, correct, first, second, third, reason] = row.split('|');
    return {id: topic + '-' + index, topic, prompt, accepted: [correct], wrong: [first, second, third], reason};
  })
);
