'use strict';

const geoScreen = document.querySelector('#geo2-screen');
const geoKey = 'timur-geography-part-2-v1';
const topics = {
  rocks: ['Skały i surowce mineralne', [
    'Skała składa się z jednego lub wielu minerałów. Magmowe powstają podczas stygnięcia magmy lub lawy: granit jest głębinowy, a bazalt wylewny. Osadowe powstają z okruchów (piasek, żwir, glina, piaskowiec), z wytrącania substancji (sól i gips) albo z materiału organicznego (np. węgiel). Skały przeobrażone, np. marmur i gnejs, powstają pod wpływem temperatury i ciśnienia.',
    'Surowce energetyczne to m.in. węgiel, ropa i gaz. Z rud metalicznych pozyskuje się metale, np. miedź oraz cynk i ołów. Sól i siarka to przykłady surowców chemicznych, a granit, wapień i żwir — skalnych.',
    'Na mapie połącz Górny Śląsk oraz Bogdankę z węglem kamiennym, Bełchatów i Turów z brunatnym, Lubin z rudami miedzi, a Kłodawę z solą. Piaski, żwiry i gliny są powszechne na północy i w centrum, gdzie działał lądolód.'
  ], ['Rozmieszczenie surowców', 'https://zpe.gov.pl/a/troche-teorii/DA5PQXTOQ']],
  factors: ['Czynniki kształtujące klimat', [
    'Szerokość geograficzna decyduje o kącie padania promieni słonecznych. Wyższe partie gór są zwykle chłodniejsze. Gdy wilgotne powietrze wznosi się nad stokiem, ochładza się i łatwiej tworzy chmury oraz opad.',
    'Atlantyk łagodzi temperatury, a wnętrze kontynentu sprzyja większej amplitudzie. Wpływ Bałtyku jest najbardziej widoczny przy wybrzeżu. Ląd ogrzewa się szybciej niż woda, dlatego bryza dzienna wieje od morza, a nocna zwykle w przeciwnym kierunku.',
    'Polarno-morskie masy napływają zwykle z zachodu i są wilgotne; polarno-kontynentalne ze wschodu są zwykle suchsze. Arktyczne mogą przynosić silne ochłodzenie, zwrotnikowe ocieplenie. Halny to ciepły, suchy wiatr po zawietrznej stronie gór, gdzie opadające powietrze się ogrzewa.'
  ], ['Masy powietrza i czynniki klimatyczne', 'https://zpe.gov.pl/a/przeczytaj/DSCauhSet']],
  climate: ['Cechy klimatu Polski', [
    'Polska ma klimat umiarkowany ciepły przejściowy. Przeważają wiatry z kierunków zachodnich. Zimy są zazwyczaj łagodniejsze na zachodzie i nad morzem niż na wschodzie, a roczna amplituda temperatury zwykle rośnie ku wschodowi.',
    'Opady są zwykle większe w górach, a mniejsze np. na Kujawach. Najczęściej maksimum opadów wypada latem. Na klimatogramie linia pokazuje temperaturę, a słupki opady. Amplituda to najwyższa średnia miesięczna minus najniższa. Roczna suma opadów to suma miesięcznych wartości.',
    'Sześć termicznych pór roku to przedwiośnie, wiosna, lato, jesień, przedzimie i zima. Okres wegetacyjny wiąże się z progiem 5°C średniej dobowej. Jest zwykle dłuższy na południowo-zachodnich nizinach niż w wysokich górach.'
  ], ['Mapy temperatury i opadów', 'https://zpe.gov.pl/a/klimat-polski/D1GwXj5uF']],
  waters: ['Wody powierzchniowe', [
    'System rzeczny to rzeka główna i jej dopływy. Dorzecze jest obszarem, z którego spływają wody do tej sieci. Dział wodny oddziela dorzecza lub zlewiska. Zlewisko obejmuje obszar odprowadzający wodę do danego morza lub oceanu. Prawie cała Polska należy do zlewiska Bałtyku.',
    'Wisła zaczyna się na stokach Baraniej Góry. Odra ma źródło w Czechach. Do dorzecza Wisły należą m.in. San, Dunajec, Narew i Bug. Bug wpada do Narwi. Do dorzecza Odry należą m.in. Warta, Noteć, Bóbr i Nysa Łużycka. Noteć wpada do Warty. Strony dopływów ustalaj zgodnie z kierunkiem prądu.',
    'Jeziora polodowcowe dominują na pojezierzach. Śniardwy to przykład jeziora morenowego, Jeziorak i Hańcza rynnowych, Morskie Oko cyrkowego. Łebsko jest przybrzeżne, Drużno deltowe, a starorzecze to odcięte zakole rzeki. Śniardwy są największe powierzchniowo, Hańcza jest najgłębsza.'
  ], ['Mapa rzek i jezior', 'https://zpe.gov.pl/a/wody-powierzchniowe-i-podziemne-w-polsce/D1EGGJELT']],
  floods: ['Ochrona przeciwpowodziowa a występowanie i skutki powodzi', [
    'Wezbranie jest wzrostem stanu wody. Powódź oznacza zalanie terenu zwykle suchego. Wyróżnia się m.in. powodzie opadowe, roztopowe, zatorowe i sztormowe. Zagrożone są doliny dużych rzek i ich dopływów, a gwałtowne wezbrania pojawiają się także w zlewniach górskich.',
    'Rozróżnij przyczynę, zagrożenie i straty. Ulewa zwiększa odpływ, asfalt przyspiesza spływanie wody, a domy na terenach zalewowych zwiększają potencjalne straty. Skutki mogą dotyczyć ludzi, gospodarki i środowiska.',
    'Retencja to czasowe zatrzymanie wody. Mokradła i tereny zalewowe pomagają w naturalnej retencji. Wały, poldery i zbiorniki mogą ograniczać zagrożenie. Planowanie zabudowy poza terenami zalewowymi oraz ostrzeganie i ewakuacja pomagają ograniczać straty.'
  ], ['Mapy i sposoby ochrony', 'https://zpe.gov.pl/a/ochrona-przeciwpowodziowa/DIzgm0Ncz']]
};
const orderQuestions = [
  {id:'vistula-order',topic:'waters',prompt:'Ułóż drogę wody znad górnego Bugu do morza.',order:['Bug','Narew','Wisła','Morze Bałtyckie'],reason:'Bug jest dopływem Narwi. Narew wpada do Wisły, a Wisła uchodzi do Bałtyku.'},
  {id:'odra-order',topic:'waters',prompt:'Ułóż drogę wody znad górnej Noteci do morza.',order:['Noteć','Warta','Odra','Zalew Szczeciński','Morze Bałtyckie'],reason:'Noteć wpada do Warty, Warta do Odry. Wody Odry docierają przez zalew i cieśniny do Bałtyku.'},
  {id:'flood-order',topic:'floods',prompt:'Ułóż typowy ciąg zdarzeń prowadzący do powodzi opadowej.',order:['Długotrwały deszcz','Wzrost odpływu do rzeki','Podniesienie stanu wody','Zalanie terenu zwykle suchego'],reason:'Wzrost poziomu wody to wezbranie. O powodzi mówimy, gdy dochodzi do zalania terenu zwykle suchego.'}
];
const bank = [...geographyQuestions, ...orderQuestions];
const byId = new Map(bank.map(question => [question.id, question]));
const testSize = 40;
let saved;
try { saved = JSON.parse(localStorage.getItem(geoKey)); } catch {}
saved = saved && typeof saved === 'object' ? saved : {};
saved.mistakes = Array.isArray(saved.mistakes) ? [...new Set(saved.mistakes.filter(id => byId.has(id)))] : [];
let round;
let selection = [];
let options = [];

function save() {
  try { localStorage.setItem(geoKey, JSON.stringify(saved)); } catch {}
}
function portal(score) {
  try {
    const data = JSON.parse(localStorage.getItem('portal-timura-v1')) || {};
    const state = {...data,last:'geography2'};
    if (Number.isInteger(score)) state.geography2 = {score,total:testSize};
    localStorage.setItem('portal-timura-v1', JSON.stringify(state));
  } catch {}
}
function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}
function render(html) {
  geoScreen.innerHTML = html;
  window.scrollTo(0,0);
  geoScreen.querySelector('h1,h2')?.focus({preventScroll:true});
}
function button(command, label, primary = false) {
  return `<button type="button" data-command="${command}"${primary?' class="primary"':''}>${label}</button>`;
}
function notes(topic) {
  const [, paragraphs, [linkText, url]] = topics[topic];
  const content = paragraphs.map(note => `<p>${note}</p>`).join('');
  return content + `<p><a href="${url}" target="_blank" rel="noopener">${linkText} · ZPE ↗</a></p>`;
}
function validSession(session) {
  return session && ['topic','test','retry'].includes(session.mode) && Array.isArray(session.ids)
    && session.ids.length && session.ids.every(id => byId.has(id))
    && Array.isArray(session.answers) && session.answers.length <= session.ids.length
    && session.answers.every((answer,index) => answer?.id === session.ids[index] && typeof answer.correct === 'boolean'
      && Array.isArray(answer.value) && answer.value.every(value => allowed(byId.get(answer.id)).includes(value)))
    && typeof session.feedback === 'boolean' && (!session.feedback || session.answers.length > 0);
}
function menu() {
  const resume = validSession(saved.round);
  render(`<section class="hero"><p class="eyebrow">Geografia · klasa 7</p><h1 tabindex="-1">Środowisko przyrodnicze Polski · cz. 2</h1>
    <p class="lead">${bank.length} zadań. Skały, klimat, wody powierzchniowe i powodzie. Wybierz lekcję albo rozwiąż test mieszany.</p></section>
    <section class="panel"><h2>Sprawdź się</h2><p>${testSize} zadań w teście mieszanym. Po każdym pytaniu zobaczysz, dlaczego odpowiedź jest poprawna.</p>
    <div class="actions">${resume ? button('resume','Kontynuuj →',true) : ''}${button('test',`Test mieszany · ${testSize} zadań`,!resume)}
    ${saved.mistakes.length ? button('mistakes',`Powtórz błędy · ${saved.mistakes.length}`) : ''}</div>
    ${Number.isInteger(saved.last) ? `<p class="quiet">Ostatni wynik · ${saved.last}/${testSize}</p>` : ''}</section>
    <section class="panel"><h2>Ucz się po kolei</h2>
    ${Object.entries(topics).map(([id,[title]]) => `<details><summary>${title}</summary>${notes(id)}
      <div class="actions">${button('topic:'+id,'Przećwicz temat →',true)}</div></details>`).join('')}</section>`);
}
function makeTest() {
  const drawn = Object.keys(topics).flatMap(topic => {
    const sequences = orderQuestions.filter(question => question.topic === topic);
    const regular = shuffle(geographyQuestions.filter(question => question.topic === topic));
    return [...regular.slice(0,8-sequences.length),...sequences];
  });
  return shuffle(drawn);
}
function start(mode, questions) {
  if (!questions.length) return;
  round = {mode,ids:questions.map(question => question.id),answers:[],feedback:false};
  saved.round = round;
  save();
  showQuestion();
}
function allowed(question) {
  return question.order || [...question.accepted,...question.wrong];
}
function currentQuestion() {
  return byId.get(round.ids[round.answers.length - Number(round.feedback)]);
}
function showQuestion() {
  const question = currentQuestion();
  if (!question) return results();
  const answered = round.feedback ? round.answers.at(-1) : null;
  selection = answered ? [...answered.value] : [];
  options = shuffle(allowed(question));
  render(`<section class="panel"><div class="row"><p class="eyebrow">${round.mode === 'test' ? 'Test mieszany' : topics[question.topic][0]}</p>
    <span class="pill">${round.answers.length+Number(!answered)}/${round.ids.length}</span></div>
    <progress class="english-progress" aria-label="Postęp" value="${round.answers.length}" max="${round.ids.length}"></progress>
    <h2 tabindex="-1">${question.prompt}</h2><p>${question.order ? 'Klikaj elementy w odpowiedniej kolejności.' : 'Wybierz jedną odpowiedź.'}</p>
    ${question.order ? '<div class="geo2-flow geo2-answer" id="geo2-sequence" aria-live="polite"></div>' : ''}
    <div class="english-options" id="geo2-options"></div>
    <div class="actions">${answered ? button('next',round.answers.length===round.ids.length?'Zobacz wynik →':'Następne zadanie →',true) :
      (question.order ? button('undo','Cofnij wybór') : '') + button('check','Sprawdź odpowiedź',true)}</div>
    ${answered ? feedback(question,answered) : ''}</section>`);
  const feedbackBox = geoScreen.querySelector('.feedback');
  if (feedbackBox) {
    const actions = geoScreen.querySelector('.actions');
    actions.before(feedbackBox);
    feedbackBox.focus();
  }
  updateOptions(question);
}
function updateOptions(question) {
  geoScreen.querySelector('#geo2-options').innerHTML = options.map((option,index) => {
    const chosen = selection.includes(option);
    const disabled = round.feedback || (question.order && chosen);
    return `<button type="button" data-option="${index}" aria-pressed="${chosen}" ${disabled?'disabled':''}>${option}</button>`;
  }).join('');
  if (question.order) {
    geoScreen.querySelector('#geo2-sequence').innerHTML = selection.map((item,index) => `<span>${index+1}. ${item}</span>`).join('');
  }
  const check = geoScreen.querySelector('[data-command="check"]');
  if (check) check.disabled = selection.length !== (question.order?.length ?? 1);
  const undo = geoScreen.querySelector('[data-command="undo"]');
  if (undo) undo.disabled = !selection.length;
}
function checkAnswer() {
  const question = currentQuestion();
  const correct = question.order || question.accepted;
  if (round.feedback || selection.length !== correct.length) return;
  const match = selection.every((value,index) => value === correct[index]);
  round.answers.push({id:question.id,value:[...selection],correct:match});
  round.feedback = true;
  saved.mistakes = match ? saved.mistakes.filter(id => id !== question.id) : [...new Set([...saved.mistakes,question.id])];
  save();
  showQuestion();
}
function feedback(question,answer) {
  const expected = question.order || question.accepted;
  return `<div class="feedback ${answer.correct?'':'bad'}" tabindex="-1">
    <strong>${answer.correct?'Dobrze!':'Sprawdź, co tu rozstrzyga'}</strong>
    ${answer.correct?'':`<p>Twój wybór · ${answer.value.join(' → ')}</p><p>Poprawnie · ${expected.join(' → ')}</p>`}
    <p>${question.reason}</p></div>`;
}
function results() {
  const mistakes = round.answers.filter(answer => !answer.correct);
  const score = round.answers.length - mistakes.length;
  if (round.mode === 'test') {
    saved.last = score;
    portal(score);
  }
  delete saved.round;
  save();
  render(`<section class="panel"><h1 tabindex="-1">Twój wynik</h1><p class="english-result">${score}/${round.ids.length}</p>
    <div class="geo2-grid">${Object.entries(topics).map(([id,[title]]) => {
      const answers = round.answers.filter(answer => byId.get(answer.id).topic===id);
      return answers.length ? `<div><strong>${title}</strong><p>${answers.filter(answer => answer.correct).length}/${answers.length}</p></div>` : '';
    }).join('')}</div>
    <div class="actions">${mistakes.length ? button('retry','Powtórz błędy z tej rundy',true) : ''}${button('menu','Wybierz temat')}</div>
    <div class="answers">${mistakes.map(answer => {
      const q = byId.get(answer.id);
      return `<details><summary>${q.prompt}</summary>${feedback(q,answer)}</details>`;
    }).join('')}</div></section>`);
}
document.querySelector('#geo2-menu').addEventListener('click',menu);
geoScreen.addEventListener('click',event => {
  const choice = event.target.closest('[data-option]');
  if (choice && !choice.disabled && !round.feedback) {
    const question = currentQuestion();
    const index = Number(choice.dataset.option);
    const option = options[index];
    selection = question.order ? [...selection,option] : [option];
    updateOptions(question);
    const target = question.order ? '[data-option]:not(:disabled)' : `[data-option="${index}"]`;
    (geoScreen.querySelector(target) || geoScreen.querySelector('[data-command="check"]'))?.focus();
    return;
  }
  const control = event.target.closest('[data-command]');
  if (!control || control.disabled) return;
  const [action,value] = control.dataset.command.split(':');
  switch (action) {
    case 'menu': menu(); break;
    case 'topic': start('topic',shuffle(bank.filter(question => question.topic === value))); break;
    case 'test': start('test',makeTest()); break;
    case 'mistakes': start('retry',shuffle(saved.mistakes.map(id => byId.get(id)))); break;
    case 'retry': start('retry',shuffle(round.answers.filter(answer => !answer.correct).map(answer => byId.get(answer.id)))); break;
    case 'resume': if(validSession(saved.round)) {round=saved.round;showQuestion();} break;
    case 'undo': selection.pop(); updateOptions(currentQuestion()); break;
    case 'check': checkAnswer(); break;
    case 'next': round.feedback=false; save(); showQuestion(); break;
  }
});
portal();
menu();
