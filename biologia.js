'use strict';

const bioScreen = document.querySelector('#bio-screen');
const bioKey = 'timur-biology-circulation-v1';
const topics = {
  blood: ['Budowa i funkcje krwi', [
    'Osocze jest częścią płynną. Erytrocyty przenoszą tlen dzięki hemoglobinie. Leukocyty uczestniczą w obronie organizmu, a płytki pomagają w tamowaniu krwawienia. Sieć fibryny wzmacnia skrzep.',
    'AB0 opisuje antygeny A i B na erytrocytach. Grupa 0 nie ma żadnego z tych dwóch antygenów. Rh+ zwykle oznacza obecność antygenu D. Przed podaniem składnika krwi sprawdza się zgodność.',
    'W morfologii HGB oznacza stężenie hemoglobiny, RBC liczbę erytrocytów, WBC liczbę leukocytów, a PLT liczbę płytek. Krwiodawstwo zapewnia składniki krwi potrzebne m.in. podczas operacji i leczenia.'
  ]],
  vessels: ['Naczynia krwionośne', [
    'Tętnice prowadzą krew od serca, a żyły do serca. O rodzaju naczynia decyduje kierunek przepływu. Tętnice płucne niosą krew uboższą w tlen, a żyły płucne bogatszą w tlen.',
    'Tętnice mają grubsze, sprężyste ściany. W wielu żyłach, szczególnie w kończynach, zastawki ograniczają cofanie się krwi. Naczynia włosowate mają cienką ścianę, przez którą zachodzi wymiana substancji.'
  ]],
  heart: ['Budowa i działanie serca', [
    'Każda strona serca ma przedsionek, który przyjmuje krew, i komorę, która ją wypycha. Przegroda oddziela prawą stronę od lewej. Lewa komora ma grubszą ścianę, bo tłoczy krew do całego ciała.',
    'Zastawka trójdzielna leży między prawymi jamami, dwudzielna między lewymi. Zastawki półksiężycowate znajdują się przy wyjściach do aorty i pnia płucnego. Wszystkie zapobiegają cofaniu się krwi.',
    'W szkolnym modelu wyróżniamy skurcz przedsionków, skurcz komór i rozkurcz obu par jam. Własne naczynia wieńcowe zaopatrują mięsień sercowy w tlen.'
  ]],
  circulation: ['Mały i duży obieg krwi', [
    'Mały obieg prowadzi do płuc. Krew pobiera tam tlen i oddaje dwutlenek węgla. Duży obieg prowadzi przez tkanki ciała, gdzie krew zwykle oddaje tlen i odbiera dwutlenek węgla.',
    'Początek każdego obiegu to komora, koniec to przedsionek. Zapamiętaj, z której strony serca krew wypływa w każdym obiegu.'
  ]],
  practice: ['Tętno, ciśnienie i higiena', [
    'Tętno to skutek fali ciśnienia wywołanej przez pracę serca. W doświadczeniu porównaj pomiary tej samej osoby przed wysiłkiem i bezpośrednio po nim. Ciśnienie skurczowe to wyższa wartość, a rozkurczowe niższa.',
    'Miażdżyca dotyczy zmian w ścianie tętnic, a zawał serca uszkodzenia mięśnia wskutek niedokrwienia. Nadciśnienie oznacza utrzymujące się zbyt wysokie ciśnienie. Niedokrwistość wiąże się z obniżonym stężeniem hemoglobiny, a białaczka jest chorobą nowotworową układu krwiotwórczego.',
    'Aktywność fizyczna, zbilansowana dieta i unikanie palenia wspierają układ krążenia. Przy silnym krwawieniu z rany bez tkwiącego przedmiotu stosuje się bezpośredni ucisk przez opatrunek i wzywa pomoc pod 112.'
  ]]
};
const routes = {
  small: ['Prawa komora','Tętnice płucne','Naczynia włosowate płuc','Żyły płucne','Lewy przedsionek'],
  large: ['Lewa komora','Aorta i tętnice','Naczynia włosowate tkanek','Żyły główne','Prawy przedsionek']
};
const orderQuestions = [
  {id:'small-order',topic:'circulation',prompt:'Ułóż drogę krwi w małym obiegu.',order:routes.small,reason:'Prawa komora tłoczy krew do płuc. Po wymianie gazowej krew wraca żyłami płucnymi do lewego przedsionka.'},
  {id:'large-order',topic:'circulation',prompt:'Ułóż drogę krwi w dużym obiegu.',order:routes.large,reason:'Lewa komora tłoczy krew do aorty i dalej do tkanek. Krew wraca żyłami głównymi do prawego przedsionka.'}
];
const bank = [...biologyQuestions, ...orderQuestions];
const byId = new Map(bank.map(question => [question.id, question]));
const testSize = 35;
let saved;
try { saved = JSON.parse(localStorage.getItem(bioKey)); } catch {}
saved = saved && typeof saved === 'object' ? saved : {};
saved.mistakes = Array.isArray(saved.mistakes) ? [...new Set(saved.mistakes.filter(id => byId.has(id)))] : [];
let round;
let selection = [];
let options = [];

function save() {
  try { localStorage.setItem(bioKey, JSON.stringify(saved)); } catch {}
}
function portal(score) {
  try {
    const data = JSON.parse(localStorage.getItem('portal-timura-v1')) || {};
    const state = {...data,last:'biology'};
    if (Number.isInteger(score)) state.biology = {score,total:testSize};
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
  bioScreen.innerHTML = html;
  window.scrollTo(0,0);
  bioScreen.querySelector('h1,h2')?.focus({preventScroll:true});
}
function button(command, label, primary = false) {
  return `<button type="button" data-command="${command}"${primary?' class="primary"':''}>${label}</button>`;
}
function diagram(parts, small) {
  return `<p class="bio-flow">${parts.map((part,index) => {
    const oxygen = index === 2 ? '' : (index < 2) === small ? 'low' : 'high';
    return `${index ? '<b aria-hidden="true">→</b>' : ''}<span data-oxygen="${oxygen}">${part}</span>`;
  }).join('')}</p>`;
}
function notes(topic) {
  const content = topics[topic][1].map(note => `<p>${note}</p>`).join('');
  if (topic === 'circulation') {
    return content + `<h3>Obieg płucny</h3>${diagram(routes.small,true)}<h3>Obieg ustrojowy</h3>${diagram(routes.large,false)}
      <p class="quiet">Niebieski oznacza krew uboższą w tlen, czerwony bogatszą. To kolory umowne.</p>
      <div class="actions">${button('order:small-order','Ułóż mały obieg')}${button('order:large-order','Ułóż duży obieg')}</div>`;
  }
  if (topic === 'heart') {
    return content + '<div class="bio-grid"><div><h3>Prawa strona serca</h3><p>Żyły główne → prawy przedsionek → zastawka trójdzielna → prawa komora → pień płucny.</p></div><div><h3>Lewa strona serca</h3><p>Żyły płucne → lewy przedsionek → zastawka dwudzielna → lewa komora → aorta.</p></div></div>';
  }
  return content;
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
  render(`<section class="hero"><p class="eyebrow">Biologia · klasa 7</p><h1 tabindex="-1">Układ krwionośny</h1>
    <p class="lead">${bank.length} zadań. Prześledź drogę krwi, rozpoznaj funkcje narządów i sprawdź, co potrafisz wyjaśnić.</p></section>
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
    const regular = shuffle(biologyQuestions.filter(question => question.topic === topic));
    return topic === 'circulation' ? [...regular.slice(0,5),...orderQuestions] : regular.slice(0,7);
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
    <h2 tabindex="-1">${question.prompt}</h2><p>${question.order ? 'Klikaj elementy w kolejności przepływu.' : 'Wybierz jedną odpowiedź.'}</p>
    ${question.order ? '<div class="bio-flow bio-answer" id="bio-sequence" aria-live="polite"></div>' : ''}
    <div class="english-options" id="bio-options"></div>
    <div class="actions">${answered ? button('next',round.answers.length===round.ids.length?'Zobacz wynik →':'Następne zadanie →',true) :
      (question.order ? button('undo','Cofnij wybór') : '') + button('check','Sprawdź odpowiedź',true)}</div>
    ${answered ? feedback(question,answered) : ''}</section>`);
  const feedbackBox = bioScreen.querySelector('.feedback');
  if (feedbackBox) {
    const actions = bioScreen.querySelector('.actions');
    actions.before(feedbackBox);
    feedbackBox.focus();
  }
  updateOptions(question);
}
function updateOptions(question) {
  bioScreen.querySelector('#bio-options').innerHTML = options.map((option,index) => {
    const chosen = selection.includes(option);
    const disabled = round.feedback || (question.order && chosen);
    return `<button type="button" data-option="${index}" aria-pressed="${chosen}" ${disabled?'disabled':''}>${option}</button>`;
  }).join('');
  if (question.order) {
    bioScreen.querySelector('#bio-sequence').innerHTML = selection.map((item,index) => `<span>${index+1}. ${item}</span>`).join('');
  }
  const check = bioScreen.querySelector('[data-command="check"]');
  if (check) check.disabled = selection.length !== (question.order?.length ?? 1);
  const undo = bioScreen.querySelector('[data-command="undo"]');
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
    <div class="bio-grid">${Object.entries(topics).map(([id,[title]]) => {
      const answers = round.answers.filter(answer => byId.get(answer.id).topic===id);
      return answers.length ? `<div><strong>${title}</strong><p>${answers.filter(answer => answer.correct).length}/${answers.length}</p></div>` : '';
    }).join('')}</div>
    <div class="actions">${mistakes.length ? button('retry','Powtórz błędy z tej rundy',true) : ''}${button('menu','Wybierz temat')}</div>
    <div class="answers">${mistakes.map(answer => {
      const q = byId.get(answer.id);
      return `<details><summary>${q.prompt}</summary>${feedback(q,answer)}</details>`;
    }).join('')}</div></section>`);
}
document.querySelector('#bio-menu').addEventListener('click',menu);
bioScreen.addEventListener('click',event => {
  const choice = event.target.closest('[data-option]');
  if (choice && !choice.disabled && !round.feedback) {
    const question = currentQuestion();
    const index = Number(choice.dataset.option);
    const option = options[index];
    selection = question.order ? [...selection,option] : [option];
    updateOptions(question);
    const target = question.order ? '[data-option]:not(:disabled)' : `[data-option="${index}"]`;
    (bioScreen.querySelector(target) || bioScreen.querySelector('[data-command="check"]'))?.focus();
    return;
  }
  const control = event.target.closest('[data-command]');
  if (!control || control.disabled) return;
  const [action,value] = control.dataset.command.split(':');
  switch (action) {
    case 'menu': menu(); break;
    case 'topic': start('topic',shuffle(bank.filter(question => question.topic === value))); break;
    case 'test': start('test',makeTest()); break;
    case 'order': start('topic',[byId.get(value)]); break;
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
