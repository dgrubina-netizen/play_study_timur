'use strict';
// A lesson rehearses one delivery across listening, building and a new context.
// Each event is independent, so it can also be replayed as a correction.
const missions = [];
const markers = {};
const cards = {};
const add=(id,label,picture,extra='')=>{cards[id]={label,picture,extra};};
function bank(code,entries) {
  markers[code]=entries.map(([key,label,art,desc])=>{add(key,label,art,desc);return key;});
}
bank('sky',[
  ['sunny','Słońce','☀️'],['raining','Deszcz','🌧️'],['snowing','Śnieg','🌨️'],
  ['cloudy','Chmury','☁️'],['windy','Wiatr','💨'],['stormy','Burza','⛈️']
]);
bank('temp',[['hot','Gorąco','☀️'],['cold','Zimno','❄️']]);
bank('coat',[['hat','Czapka','🧢'],['scarf','Szalik','🧣'],['gloves','Rękawiczki','🧤'],['sweater','Sweter','👕'],['sunglasses','Okulary','🕶️'],['umbrella','Parasol','☂️']]);
bank('season',[['spring','Wiosna','🌼'],['summer','Lato','🌞'],['autumn','Jesień','🍂'],['winter','Zima','⛄']]);
bank('feel',[['happy','Radosna','😄'],['worried','Zmartwiona','😟'],['angry','Zła','😠'],['tired','Zmęczona','🥱'],['sad','Smutna','😢'],['scared','Przestraszona','😨']]);
bank('supply',[['food','Jedzenie','🥪'],['water','Woda','💧'],['pillow','Poduszka','🛏️'],['umbrella','Parasol','☂️']]);
bank('colour',[['red','Czerwony','🔴'],['yellow','Żółty','🟡'],['green','Zielony','🟢'],['purple','Fioletowy','🟣'],['blue','Niebieski','🔵']]);
bank('digit',[['13','Trzynaście','13'],['9','Dziewięć','9'],['14','Czternaście','14'],['19','Dziewiętnaście','19'],['4','Cztery','4'],['8','Osiem','8']]);
bank('move',[['dance','Taniec','💃'],['run','Bieg','🏃'],['jump','Skok','🦘'],['read','Czytanie','📚'],['sing','Śpiew','🎤'],['swim','Pływanie','🏊']]);
bank('place',[['school','Szkoła','🏫'],['park','Park','🌳'],['cafe','Kawiarnia','☕'],['shop','Sklep','🏪'],['museum','Muzeum','🏛️'],['cinema','Kino','🎬']]);
bank('day',[['wake','Pobudka','⏰'],['breakfast','Śniadanie','🥣'],['school','Szkoła','🏫'],['brush','Mycie zębów','🪥'],['sleep','Sen','🛌']]);
bank('hobby',[['cycling','Rower','🚴'],['fishing','Ryby','🎣'],['karate','Karate','🥋'],['art','Plastyka','🎨'],['music','Muzyka','🎻'],['swim','Pływanie','🏊']]);
bank('animal',[['lion','Lew','🦁'],['monkey','Małpa','🐒'],['elephant','Słoń','🐘'],['giraffe','Żyrafa','🦒'],['rabbit','Królik','🐇'],['penguin','Pingwin','🐧']]);
bank('feed',[['meat','Mięso','🥩'],['leaves','Liście','🍃'],['fish','Ryby','🐟'],['grass','Trawa','🌱'],['fruit','Owoce','🍌']]);
bank('sport',[['surf','Deska','🏄'],['tennis','Rakieta','🎾'],['bike','Rower','🚲'],['football','Piłka nożna','⚽'],['basketball','Koszykówka','🏀'],['ski','Narty','🎿']]);
function island(title,name,desc,icon,tint,example,translation,story,win) {
  missions.push({title,name,desc,icon,tint,example,translation,story,win,list:[]});
}
function task(kind,prompt,voice,answer,options,tip,more={}) {
  missions[missions.length-1].list.push({kind,prompt,voice,answer,options,tip,...more});
}
function take(cat,prompt,voice,answer,tip,more={}) {
  task('take',prompt,voice,answer.split(' '),markers[cat],tip,{cat,...more});
}
function build(prompt,voice,chunks,tip,more={}) {
  const tiles=chunks.split('|');
  task('build',prompt,voice,tiles,tiles,tip,more);
}
function fact(prompt,voice,chunks,tip,more={}) {
  build(prompt,voice,chunks,tip,{ordered:true,...more});
}
function weather(condition,temperature,tip) {
  task('weather','Ustaw niebo i temperaturę według prognozy.',`It’s ${condition}. It’s ${temperature}.`,[condition,temperature],[...markers.sky,...markers.temp],tip);
}
function dial(prompt,voice,hour,minute,tip){
  task('dial',prompt,voice,[hour,minute],[],tip);
}
island('Hello!','Stacja startowa','Litery, liczby i kolory','✉️','#fbd5ac','My name is Pola.','Mam na imię Pola.','Kotka Pola straciła swój identyfikator. Złóż nowy i znajdź jej balon.','Pola ma już identyfikator. Możesz teraz odbierać listy z wysp!');
fact('Ułóż imię pilotki z liter, tak jak je słyszysz.','P, O, L, A.','P|O|L|A','Posłuchaj powoli: pi, oł, el, ej. Zacznij od P.');
take('colour','Pomaluj balon w kolejności z nagrania.','Purple, green, yellow.','purple green yellow','Purple to fioletowy, green to zielony, yellow to żółty.');
take('digit','Dotknij numeru właściwej bramki.','My lucky number is thirteen.','13','Thirteen to 13. Końcówka -teen mówi o liczbie od 13 do 19.');
build('Powiedz, że masz dziewięć lat.','I’m nine years old.','I’m|nine|years|old.','Po I’m wstaw wiek. Nine to dziewięć.');
take('digit','Wprowadź kod do skrzynki w tej samej kolejności.','Four, fourteen, eight.','4 14 8','Four i fourteen brzmią podobnie. Posłuchaj końcówki drugiej liczby.');
build('Napisz na karcie: mój ulubiony kolor to niebieski.','My favourite colour is blue.','My|favourite|colour|is|blue.','Na początku powiedz My favourite colour. Dopiero potem dodaj is i nazwę koloru.');
island('I’m happy','Dolina przyjaciół','Uczucia i pomoc','💌','#f9b9cf','Is he sad? No, he’s tired.','Czy on jest smutny? Nie, jest zmęczony.','Odbierz wiadomości od załogi. Pomożesz jej przygotować się do lotu?','Załoga odpoczęła i jest znów gotowa do lotu!');
take('feel','Jaką minę ma Pola? Ustaw jej nastrój.','I’m worried. I can’t find my bag.','worried','Worried to zmartwiona. Zgubiła torbę i martwi się o nią.');
take('supply','Co przyda się pilotowi?','I’m thirsty, but I’m not hungry.','water','Thirsty znaczy spragniony. Hungry znaczy głodny; not hungry wyklucza głód.');
take('feel','Wybierz dwie miny Poli, od pierwszej do ostatniej.','First I’m scared. Then I’m happy.','scared happy','Scared oznacza strach; happy to radość. Then oznacza potem.');
build('Zapytaj, czy ona jest zmęczona.','Is she tired?','Is|she|tired?','W pytaniu o nią użyj Is she…? W zdaniu twierdzącym kolejność jest odwrotna.');
take('supply','Wyślij obu osobom to, czego potrzebują. Najpierw tacie.','Dad is hungry. Mum is thirsty.','food water','Dad to tata, mum to mama. Hungry oznacza głód, a thirsty pragnienie.');
build('Popraw plotkę: on nie jest zły, jest smutny.','He isn’t angry. He’s sad.','He|isn’t|angry.|He’s|sad.','Przeczenie: He isn’t… Potem podaj prawdziwe uczucie: He’s…');
take('feel','Pokaż, jak zmienia się nastrój kotki.','I’m angry, then sad, then tired.','angry sad tired','Angry to zła, sad to smutna, tired to zmęczona.');
island('It’s snowing','Wyspa pogody','Niebo, ubrania, miesiące','🌦️','#ffe39b','It’s snowing. It’s cold.','Pada śnieg. Jest zimno.','Wiatr pomieszał prognozy! Ustaw niebo, ubierz Polę i napraw kalendarz, żeby balon trafił do domu.','Wszystkie stacje znów nadają prognozy. Pod chmurami pojawiła się tęcza!');
weather('snowing','cold','Snowing to opady śniegu. Cold oznacza zimno. Zobacz, jak spadają białe płatki.');
take('coat','Ubierz Polę. Dotknij obu rzeczy w podanej kolejności.','I need my hat and my scarf.','hat scarf','Hat to nakrycie głowy. Scarf to szalik, który owija szyję.');
weather('raining','cold','Raining to deszcz. To krople, a nie płatki śniegu. Cold oznacza zimno.');
take('coat','Pola pakuje dwie rzeczy. Podaj je w kolejności z listu.','Where are my gloves and my umbrella?','gloves umbrella','Gloves zakładasz na dłonie, umbrella chroni Cię przed deszczem.');
build('Nadaj komunikat: jest pochmurno i zimno.','It’s cloudy and cold.','It’s|cloudy|and|cold.','Cloudy mówi o chmurach, cold o temperaturze. Połącz je słowem and.',{scene:'cloudy'});
weather('sunny','hot','Sunny to słonecznie. Hot oznacza gorąco.');
take('coat','Przygotuj Polę na kolejny lot.','I’ve got a sweater. I need my sunglasses.','sunglasses','I’ve got znaczy mam. I need znaczy potrzebuję. Wybierz to, czego jeszcze brakuje.',{scene:'sunny'});
weather('windy','hot','Windy oznacza, że wieje wiatr. Może być przy tym gorąco czyli hot.');
build('Zapytaj inną załogę, jaka jest pogoda.','What’s the weather like?','What’s|the|weather|like?','Zapamiętaj cały początek: What’s the weather…? Na końcu dodaj like.');
[
 ['winter','December','January','February','grudzień, styczeń, luty'],
 ['spring','March','April','May','marzec, kwiecień, maj'],
 ['summer','June','July','August','czerwiec, lipiec, sierpień'],
 ['autumn','September','October','November','wrzesień, październik, listopad']
].forEach(([season,a,b,c,pl],i)=>{
  fact(`${cards[season].label}: ustaw miesiące po kolei (${pl}).`,`${a}, ${b}, ${c}.`,`${a}|${b}|${c}`,`Kalendarz pogody: ${a}, ${b}, ${c}. Powtórz te trzy słowa na głos.`,{scene:season});
});
take('season','Przypnij kartki do pór roku w Polsce. Zachowaj kolejność.','July, January, October.','summer winter autumn','July to lipiec. January to styczeń. October to październik.');
take('season','Kolejna przesyłka! Dopasuj po kolei dwie pory roku.','In April it’s spring. In August it’s summer.','spring summer','Spring to wiosna. Summer to lato. W kwietniu jest wiosna, a w sierpniu lato.');
weather('stormy','cold','Stormy oznacza burzowo. Na niebie są błyskawice. Cold znaczy zimno.');
build('Zapytaj przez radio, czy pada deszcz.','Is it raining?','Is|it|raining?','It is to stwierdzenie. Zamień pierwsze dwa wyrazy miejscami, by zadać pytanie.');
build('Ostatni meldunek: nie jest gorąco. Pada śnieg.','It isn’t hot. It’s snowing.','It|isn’t|hot.|It’s|snowing.','It isn’t hot to „nie jest gorąco”. Opowiadając o śniegu, użyj snowing.',{scene:'snowing'});
island('I’m dancing','Teatr ruchu','Co dzieje się teraz?','🎭','#edcaf1','She’s dancing.','Ona teraz tańczy.','Za chwilę zacznie się spektakl. Ustaw kolejność ruchów i wyślij opis sceny.','Kurtyna w górę! Występ załogi rozgrzał całą widownię.');
take('move','Pokaż, co robi teraz Pola.','Look at me. I’m jumping!','jump','Jumping pochodzi od jump, czyli skakać.');
take('move','Nagraj dwa ruchy pilotki.','I’m running. Now I’m dancing.','run dance','Running to bieg. Now znaczy teraz. Dancing to taniec.');
build('Powiedz, że ona teraz czyta.','She is reading.','She|is|reading.','Po She potrzebujesz is. Dodaj do read końcówkę -ing.');
take('move','Ustaw sceny w kolejności. Zignoruj przeczenie.','He isn’t dancing. He’s singing. She’s swimming.','sing swim','Isn’t znaczy nie. Singing to śpiewanie. Swimming to pływanie.');
build('Zapytaj, co on teraz robi.','What is he doing?','What|is|he|doing?','What pyta o to, co się dzieje. W pytaniu is stoi przed he.');
take('move','Finał: ustaw trzy sceny.','She’s reading. He’s running. Now they’re jumping.','read run jump','Read to czytać, run to biegać, jump to skakać. They’re to oni lub one są.');
island('There’s a park','Miasto przesyłek','Miejsca i położenie','🏡','#b8e4dd','The shop is next to the park.','Sklep jest obok parku.','Adresy się zamazały. Odczytaj wskazówki i dostarcz listy pod właściwe drzwi.','Każdy list dotarł pod właściwy adres!');
take('place','Dotknij na planie miasta adresu z koperty.','Take this letter to the museum.','museum','Museum to muzeum. Poszukaj budynku z kolumnami.');
take('place','Znajdź dwa adresy w podanej kolejności.','First the school, then the café.','school cafe','School to szkoła. Café to kawiarnia. Then znaczy potem.');
take('place','Sprawdź, co leży pomiędzy tymi miejscami.','What’s between the school and the café?','park','Between to pomiędzy. Znajdź szkołę i kawiarnię w górnym rzędzie i popatrz na środek.');
build('Wyślij wiadomość: tu jest park.','There is a park.','There|is|a|park.','Gdy mówimy o jednym miejscu, używamy There is oraz a przed nazwą.');
take('place','Dostarcz list do sąsiada sklepu w tym samym rzędzie.','What’s next to the shop?','museum','Next to znaczy obok. Shop to sklep. Spójrz na dolny rząd.');
build('Zapytaj, czy w mieście jest kino.','Is there a cinema?','Is|there|a|cinema?','W pytaniu o jedno miejsce postaw Is przed there.');
island('My day','Wieża zegarowa','Godziny i plan dnia','🕰️','#f9cba9','It’s half past seven.','Jest wpół do ósmej, czyli 7:30.','Zegar poczty stanął. Nakręć go i przypomnij Poli plan dnia.','Wskazówki znów się kręcą. Żaden balon nie spóźni się na odlot.');
dial('Nastaw zegar według komunikatu.','It’s nine o’clock.',9,0,'O’clock oznacza pełną godzinę, więc minuty ustaw na 00.');
take('day','Zaplanuj poranek pilotki w kolejności z listu.','I get up. I have breakfast. I go to school.','wake breakfast school','Get up to wstawać. Have breakfast to jeść śniadanie. Go to school to iść do szkoły.');
dial('O której Pola wstaje?','I get up at half past six.',6,30,'Half past six: minęła połowa godziny od szóstej, czyli 6:30.');
build('Napisz: Ona wstaje o siódmej.','She gets up at seven o’clock.','She|gets|up|at|seven|o’clock.','Po she mówimy gets up. Przed godziną dodaj at.');
dial('Nastaw godzinę kolacji.','We have dinner at half past five.',5,30,'Half past five znaczy 30 minut po piątej. Nastaw 5:30.');
take('day','Ułóż ostatnie czynności przed odlotem w krainę snów.','I brush my teeth. Then I go to bed.','brush sleep','Brush my teeth to myć zęby. Go to bed znaczy iść spać.');
island('My hobbies','Klub weekendowy','Dni tygodnia i hobby','🎨','#d7c6f7','I go cycling on Saturday.','W sobotę jeżdżę na rowerze.','Odczytaj plan zajęć z kartek. Zapełnij weekend przyjaciół.','Załoga ma już plan wspólnego weekendu!');
fact('Odtwórz początek tygodnia od poniedziałku.','Monday, Tuesday, Wednesday, Thursday.','Monday|Tuesday|Wednesday|Thursday','Monday to poniedziałek. Po nim Tuesday i Wednesday. Thursday to czwartek.');
fact('Teraz zaplanuj koniec tygodnia od piątku.','Friday, Saturday, Sunday.','Friday|Saturday|Sunday','Friday to piątek. Weekend to Saturday i Sunday.');
take('hobby','Spakuj sprzęt na sobotę, a potem na niedzielę.','I go fishing on Sunday. I do karate on Saturday.','karate fishing','Usłyszysz najpierw Sunday, ale zacznij od Saturday, czyli soboty. Fishing to łowienie ryb.');
build('Napisz: W piątek mam lekcje muzyki.','I have music lessons on Friday.','I|have|music|lessons|on|Friday.','Zajęcia to have … lessons. Przed dniem tygodnia daj on.');
take('hobby','Wybierz tylko wtorkowe i środowe zajęcia, w tej kolejności.','On Monday I go cycling. On Tuesday I have art lessons. On Wednesday I go swimming.','art swim','Tuesday to wtorek. Wednesday to środa. Art to plastyka. Swimming to pływanie.');
build('Zapytaj o sobotnie zajęcia.','What do you do on Saturday?','What|do|you|do|on|Saturday?','Pierwsze do pomaga zadać pytanie. Drugie oznacza robić. Zacznij What do you…');
island('Lions eat meat','Podniebny rezerwat','Zwierzęta i jedzenie','🌿','#bbe3cb','Giraffes eat leaves.','Żyrafy jedzą liście.','Przyleciały paczki dla zwierząt. Posłuchaj opiekuna i rozdaj śniadanie.','Wszystkie zwierzęta odebrały paczki. Leć dalej!');
take('animal','Odszukaj odbiorców w kolejności z listu.','First the lion, then the giraffe.','lion giraffe','Lion to lew. Giraffe to żyrafa.');
take('feed','Co spakujesz dla lwów?','Lions don’t eat grass. They eat meat.','meat','Don’t mówi, że czegoś nie robią. Grass to trawa, meat to mięso.');
take('feed','Nakarm najpierw pingwiny, potem żyrafy.','Giraffes eat leaves. Penguins eat fish.','fish leaves','Pingwiny potrzebują ryb, czyli fish. Liście dla żyraf to leaves.');
build('Ułóż pytanie: czy słonie jedzą trawę?','Do elephants eat grass?','Do|elephants|eat|grass?','Gdy pytasz o wiele zwierząt, zacznij od Do. Potem nazwa zwierząt i eat.');
take('animal','Do kogo zanieść owoce, a do kogo trawę?','The rabbits eat grass. The monkeys eat fruit.','monkey rabbit','Monkey to małpa, rabbit to królik. Fruit to owoce. Zacznij od paczki owoców.');
build('Popraw notatkę: króliki nie jedzą mięsa.','Rabbits don’t eat meat.','Rabbits|don’t|eat|meat.','W zdaniu przeczącym wstaw don’t bezpośrednio przed eat.');
island('I like surfing','Plaża mistrzów','Sport i sprzęt','🐚','#baddf5','I like surfing.','Lubię surfować.','Przy plaży otwiera się wypożyczalnia. Pomóż sportowcom dostać właściwy sprzęt.','Zawody wystartowały! Echo niesie po plaży Twoje angielskie słowa.');
take('sport','Podaj sprzęt potrzebny do ulubionego sportu.','I like surfing. I need a surfboard.','surf','Surfboard to deska, na której płyniesz po falach.');
take('sport','Podaj właściwe piłki. Najpierw dla dziewczynki.','He likes basketball. She likes football.','football basketball','She to ona, he to on. Football to piłka nożna, basketball to koszykówka.');
build('Napisz: Lubię grać w tenisa.','I like playing tennis.','I|like|playing|tennis.','Po I like użyj playing i nazwy gry.');
take('sport','Co lubi Pola? Przygotuj sprzęt do obu dyscyplin w kolejności.','I don’t like skiing. I like cycling and playing tennis.','bike tennis','Don’t like znaczy nie lubię. Cycling to jazda na rowerze; do tenisa przyda się rakieta.');
build('Zapytaj, czy rozmówca lubi jeździć na nartach.','Do you like skiing?','Do|you|like|skiing?','Zacznij od Do you like…? Skiing znaczy jazda na nartach.');
take('sport','Wyślij trzy paczki w kolejności z zamówienia.','One pair of skis, a football and a surfboard, please.','ski football surf','Skis to narty. A football oznacza tu piłkę nożną. Surfboard to deska surfingowa.');
if(typeof module!=='undefined')module.exports=missions;
