'use strict';

/* ============================================================
   ДАННЫЕ
   ============================================================ */
const EDUCATION = [
  {years:"2019", kind:"Учёная степень", title:"Кандидат медицинских наук, специальность «Психиатрия»", org:"Диссертационный совет при медицинском университете", det:"Тема диссертации: «Клинико-терапевтические закономерности тревожной депрессии при комбинированном лечении»"},
  {years:"2014–2016", kind:"Профессиональная переподготовка", title:"Психотерапия", org:"Кафедра психотерапии и медицинской психологии, 576 ч.", det:"Итоговая работа по когнитивно-поведенческой терапии тревожных расстройств"},
  {years:"2012–2014", kind:"Ординатура", title:"Психиатрия", org:"Первый Московский государственный медицинский университет", det:"Клиническая база: отделение пограничных состояний"},
  {years:"2006–2012", kind:"Высшее образование", title:"Лечебное дело, диплом с отличием", org:"Первый Московский государственный медицинский университет", det:""}
];

const EXPERIENCE = [
  {years:"с 2020", title:"Частная практика", org:"Амбулаторный приём, психотерапия и фармакотерапия", det:"Депрессивные и тревожные расстройства, ОКР, нарушения сна, расстройства адаптации"},
  {years:"2016–2022", title:"Научный сотрудник", org:"Отдел пограничной психиатрии, научный центр", det:"Клинические исследования комбинированной терапии; параллельно — ведение пациентов"},
  {years:"2014–2020", title:"Врач-психиатр, психотерапевт", org:"Государственное амбулаторное учреждение", det:"Около 3 500 первичных консультаций, групповая КПТ для пациентов с паническим расстройством"}
];

// type: article | review | chapter | abstract
const PUBLICATIONS = [
  {year:2024, type:"review", authors:["Орлова Е. В.","Иванов П. С."], title:"Комбинированная терапия тревожной депрессии: обзор рандомизированных исследований", journal:"Журнал неврологии и психиатрии", vol:"124", issue:"5", pages:"18–26", abstract:"Систематизированы данные рандомизированных исследований, сравнивающих фармакотерапию, психотерапию и их сочетание при депрессии с выраженной тревогой. Показано преимущество комбинированного подхода по частоте ответа при умеренной и тяжёлой выраженности симптомов."},
  {year:2023, type:"article", authors:["Орлова Е. В.","Смирнова А. Д.","Кузнецов М. Л."], title:"Измерение результатов в амбулаторной психиатрической практике: опыт внедрения PHQ-9 и GAD-7", journal:"Социальная и клиническая психиатрия", vol:"33", issue:"2", pages:"41–48", abstract:"Описан опыт регулярного использования шкал самооценки на каждом визите у 412 амбулаторных пациентов. Регулярное измерение сопровождалось более ранним пересмотром терапии при недостаточном ответе."},
  {year:2022, type:"chapter", authors:["Орлова Е. В."], title:"Когнитивно-поведенческая терапия в сочетании с фармакотерапией", journal:"Современные подходы в психотерапии: сборник (коллектив авторов)", vol:"", issue:"", pages:"312–329", abstract:"Глава посвящена практическим аспектам совместного применения КПТ и антидепрессантов: последовательность вмешательств, работа с приверженностью, профилактика рецидивов."},
  {year:2021, type:"article", authors:["Орлова Е. В.","Петрова Н. Г."], title:"Приверженность терапии антидепрессантами и роль информированного согласия", journal:"Обозрение психиатрии и медицинской психологии", vol:"55", issue:"3", pages:"64–71", abstract:"Проспективное наблюдение показало, что структурированное обсуждение ожидаемых эффектов и побочных действий на первом приёме связано с меньшей частотой самостоятельного прекращения лечения в первые 8 недель."},
  {year:2021, type:"review", authors:["Петрова Н. Г.","Орлова Е. В."], title:"Синдром отмены антидепрессантов: современные представления", journal:"Психиатрия и психофармакотерапия", vol:"23", issue:"2", pages:"4–11", abstract:"Обзор данных о частоте, факторах риска и стратегиях постепенной отмены антидепрессантов."},
  {year:2020, type:"article", authors:["Иванов П. С.","Орлова Е. В."], title:"Инсомния при тревожных расстройствах: клиническая структура и подходы к терапии", journal:"Психиатрия", vol:"18", issue:"4", pages:"22–30", abstract:"Анализ клинической структуры нарушений сна у пациентов с ГТР и паническим расстройством; обсуждается место когнитивно-поведенческой терапии инсомнии как метода первой линии."},
  {year:2019, type:"article", authors:["Орлова Е. В."], title:"Клинико-терапевтические закономерности тревожной депрессии", journal:"Журнал неврологии и психиатрии", vol:"119", issue:"8", pages:"33–40", abstract:"Основные результаты диссертационного исследования: предикторы ответа на терапию у пациентов с тревожной депрессией."},
  {year:2018, type:"abstract", authors:["Орлова Е. В.","Смирнова А. Д."], title:"Групповая КПТ панического расстройства в амбулаторных условиях", journal:"Материалы съезда психиатров России", vol:"", issue:"", pages:"205", abstract:"Результаты пилотной программы групповой КПТ: снижение частоты панических атак и уровня избегания к концу 10-недельного курса."},
  {year:2017, type:"abstract", authors:["Орлова Е. В."], title:"Шкалы самооценки в рутинной практике: барьеры и решения", journal:"Материалы конференции «Доказательная психиатрия»", vol:"", issue:"", pages:"48–49", abstract:"Обсуждаются организационные барьеры внедрения шкал самооценки и способы сократить нагрузку на врача."},
  {year:2016, type:"article", authors:["Кузнецов М. Л.","Орлова Е. В.","Иванов П. С."], title:"Расстройства адаптации: дифференциальная диагностика с депрессивным эпизодом", journal:"Социальная и клиническая психиатрия", vol:"26", issue:"1", pages:"12–19", abstract:"Предложен алгоритм дифференциальной диагностики расстройства адаптации и депрессивного эпизода на амбулаторном этапе."},
  {year:2023, type:"abstract", authors:["Орлова Е. В."], title:"Measurement-based care in outpatient treatment of anxious depression", journal:"European Psychiatry (Congress abstracts)", vol:"66", issue:"S1", pages:"S512", abstract:"Congress poster: routine outcome monitoring with PHQ-9 and GAD-7 in combined treatment of anxious depression."}
];
const PUB_TYPES = {article:"Статьи", review:"Обзоры", chapter:"Главы в книгах", abstract:"Тезисы"};
const PUB_TYPE_ONE = {article:"Оригинальная статья", review:"Обзор", chapter:"Глава в сборнике", abstract:"Тезисы доклада"};

// valid: «ГГГГ-ММ» или пустая строка (бессрочно); vol: объём или тире
const CERTS = [
  {title:"Периодическая аккредитация: «Психиатрия»", org:"Аккредитационная комиссия", vol:"—", year:2024, valid:"2029-03"},
  {title:"Периодическая аккредитация: «Психотерапия»", org:"Аккредитационная комиссия", vol:"—", year:2023, valid:"2028-11"},
  {title:"Когнитивно-поведенческая терапия депрессии и тревожных расстройств", org:"Ассоциация когнитивно-поведенческой психотерапии", vol:"144 ч.", year:2017, valid:""},
  {title:"Когнитивно-поведенческая терапия инсомнии (CBT-I)", org:"Повышение квалификации", vol:"72 ч.", year:2021, valid:""},
  {title:"Клиническая психофармакология", org:"Повышение квалификации, кафедра психиатрии", vol:"72 ч.", year:2022, valid:""},
  {title:"Надлежащая клиническая практика (GCP)", org:"Сертификат исследователя", vol:"36 ч.", year:2018, valid:""}
];
const ASSOC = [
  {name:"Российское общество психиатров", role:"действительный член с 2015 года"},
  {name:"European Psychiatric Association", role:"член с 2019 года"},
  {name:"Ассоциация когнитивно-поведенческой психотерапии", role:"член с 2017 года"},
  {name:"Российское общество сомнологов", role:"член с 2021 года"}
];

const FAQ = [
  {q:"Вызывают ли антидепрессанты зависимость?", a:"Современные антидепрессанты не вызывают зависимости в клиническом смысле: нет влечения и необходимости повышать дозу. При резком прекращении приёма возможен синдром отмены, поэтому отмену всегда планируем постепенно. Препараты с риском зависимости, например бензодиазепины, назначаю только короткими курсами и по строгим показаниям."},
  {q:"Можно ли обойтись только психотерапией?", a:"Во многих случаях да. При лёгкой и умеренной депрессии и большинстве тревожных расстройств психотерапия — полноценный метод первой линии. При тяжёлых состояниях обсудим, какую пользу могут добавить препараты; окончательное решение остаётся за вами."},
  {q:"Меня поставят на учёт?", a:"Добровольная консультация в частной практике не означает установления диспансерного наблюдения. Сведения о факте обращения и состоянии здоровья составляют врачебную тайну (ст. 13 ФЗ № 323) и без вашего согласия не передаются, за исключением случаев, прямо указанных в законе."},
  {q:"Что взять на первый приём?", a:"Выписки и заключения предыдущих специалистов, если они есть, список принимаемых препаратов с дозировками и результаты недавних анализов. Если документов нет — ничего страшного, начнём с беседы."}
];

/* ============================================================
   УТИЛИТЫ
   ============================================================ */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Русская типографика: неразрывные пробелы
const NB = ' ';
const SHORT = 'в|во|к|ко|с|со|у|о|об|на|по|от|до|за|из|над|под|при|про|для|без|или|и|а|но|да|не|ни|то';
const RE_SHORT = new RegExp('(?<=^|[\\s(«„ ])(' + SHORT + ')\\s+(?=\\S)', 'giu');
const RE_UNIT = /(\d)\s+(?=(?:ч\.?|мин\.?|минут\w*|₽|лет|год\w*|сесси\w*|балл\w*|нед\w*|%|кг|мг|мл)(?![а-яёА-ЯЁ]))/giu;
function tp(s){
  return String(s)
    .replace(RE_SHORT, (m, w) => w + NB)
    .replace(/(?<=\b\d{1,3})\s(?=\d{3}\b)/g, NB)
    .replace(RE_UNIT, '$1' + NB)
    .replace(/№\s+/g, '№' + NB)
    .replace(/\bФЗ\s+(?=№)/g, 'ФЗ' + NB)
    .replace(/\bст\.\s+/g, 'ст.' + NB)
    .replace(/(?<=\b[А-ЯЁA-Z]\.)\s+(?=[А-ЯЁA-Z])/g, NB)
    .replace(/(?<=[а-яёa-z])\s+(?=[А-ЯЁA-Z]\.\s)/g, NB)
    .replace(/(?<=[а-яё])\s+(?=(?:ли|же|бы)(?![а-яё]))/giu, NB)
    .replace(/\s+—/g, NB + '—');
}
const T = s => tp(esc(s));
const MONEY = n => tp(n) + NB + '<span class="rub">₽</span>';

const toastEl = $('#toast');
function toast(msg){
  toastEl.textContent = msg;
  toastEl.classList.add('is-on');
  clearTimeout(toastEl._h);
  toastEl._h = setTimeout(() => toastEl.classList.remove('is-on'), 2400);
}

/* ============================================================
   ШАПКА И НАВИГАЦИЯ
   ============================================================ */
const topBar = $('#top');
const menuBtn = $('#menuBtn'), nav = $('#nav');
addEventListener('scroll', () => topBar.classList.toggle('is-scrolled', scrollY > 8), {passive:true});
function closeMenu(){ nav.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); }
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
$$('#nav a').forEach(a => a.addEventListener('click', closeMenu));
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); menuBtn.focus(); } });

const navLinks = $$('#nav a:not(.nav__cta)');
const secIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(l => l.getAttribute('href') === '#' + e.target.id ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
  });
}, {rootMargin:'-45% 0px -50% 0px'});
['approach','formats','credentials','sources','faq'].forEach(id => secIO.observe(document.getElementById(id)));

// Кнопка записи в шапке показывается, пока в кадре нет основной кнопки героя и формы
const cta = {hero:true, book:false};
const syncCta = () => topBar.classList.toggle('show-cta', !cta.hero && !cta.book);
new IntersectionObserver(([e]) => { cta.hero = e.isIntersecting; syncCta(); }).observe($('#heroCta'));
new IntersectionObserver(([e]) => { cta.book = e.isIntersecting; syncCta(); }, {rootMargin:'0px 0px -30% 0px'}).observe($('#book'));

/* ============================================================
   ГРАФИК PHQ-9
   ============================================================ */
(function initChart(){
  const box = $('#chart'), tip = $('#tip');
  const weeks = [0,2,4,6,8,10,12,16,20,24];
  const series = {
    a:{name:'Психотерапия', v:[21,20,19,17,15,13,12,10,9,8]},
    b:{name:'Психотерапия и препараты', v:[21,19,17,14,11,9,8,6,5,5]}
  };
  const bands = [
    {from:20,to:27,range:'20–27',label:'тяжёлые',op:.24},
    {from:15,to:20,range:'15–19',label:'умеренно тяжёлые',op:.18},
    {from:10,to:15,range:'10–14',label:'умеренные',op:.12},
    {from:5,to:10,range:'5–9',label:'лёгкие',op:.07},
    {from:0,to:5,range:'0–4',label:'минимальные',op:.03}
  ];
  const notes = {0:'исходная оценка', 6:'первая оценка ответа', 12:'пересмотр плана', 24:'поддерживающая фаза'};
  const bandOf = s => s >= 20 ? 'тяжёлые' : s >= 15 ? 'умеренно тяжёлые' : s >= 10 ? 'умеренные' : s >= 5 ? 'лёгкие' : 'минимальные';
  const balls = n => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 'балл' : (a >= 2 && a <= 4 && (b < 10 || b >= 20)) ? 'балла' : 'баллов'; };
  const maxW = 24, maxS = 27;
  let active = 'b', width = 0, drawn = false;

  $('#scale').innerHTML = bands.map(b => `<li><i style="background:rgba(45,91,136,${b.op});box-shadow:inset 0 0 0 1px var(--edge)"></i>${tp(b.range + ' — ' + b.label)}</li>`).join('');

  function render(){
    const W = width, narrow = W < 560, H = narrow ? 300 : 340;
    const L = 34, R = narrow ? 8 : 150, Tp = 10, B = 46;
    const pw = W - L - R, ph = H - Tp - B;
    const x = w => L + w / maxW * pw;
    const y = s => Tp + (maxS - s) / maxS * ph;
    const path = vals => {
      const p = weeks.map((w, i) => [x(w), y(vals[i])]);
      let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
      for (let i = 0; i < p.length - 1; i++) {
        const p0 = p[i-1] || p[i], p1 = p[i], p2 = p[i+1], p3 = p[i+2] || p2;
        const c1 = [p1[0] + (p2[0]-p0[0])/6, p1[1] + (p2[1]-p0[1])/6];
        const c2 = [p2[0] - (p3[0]-p1[0])/6, p2[1] - (p3[1]-p1[1])/6];
        d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
      }
      return d;
    };

    let svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="chartDesc"><desc id="chartDesc">Схематичный график снижения баллов PHQ-9 за 24 недели лечения. При сочетании психотерапии и препаратов показатель снижается с 21 до 5 баллов, при одной психотерапии — с 21 до 8 баллов.</desc>`;
    bands.forEach(b => {
      svg += `<rect x="${L}" y="${y(b.to)}" width="${pw}" height="${y(b.from) - y(b.to)}" fill="#2D5B88" fill-opacity="${b.op}"/>`;
      if (!narrow) svg += `<text class="band-label" x="${L + pw + 12}" y="${(y(b.to) + y(b.from)) / 2 + 5}">${esc(b.label)}</text>`;
    });
    [0,5,10,15,20,27].forEach(s => svg += `<text class="axis" x="${L - 8}" y="${y(s) + 5}" text-anchor="end">${s}</text>`);
    [0,4,8,12,16,20,24].forEach(w => svg += `<text class="axis" x="${x(w)}" y="${H - B + 22}" text-anchor="middle">${w}</text>`);
    svg += `<text class="axis" x="${L + pw / 2}" y="${H - 6}" text-anchor="middle">недели лечения</text>`;
    [[6,'оценка',Tp + 18],[12,'пересмотр',Tp + 40]].forEach(([w, t, ty]) => {
      svg += `<line class="marker" x1="${x(w)}" x2="${x(w)}" y1="${Tp}" y2="${Tp + ph}"/>`;
      svg += `<text class="marker-t" x="${x(w) + 6}" y="${ty}">${t}</text>`;
    });
    const order = active === 'a' ? ['b','a'] : ['a','b'];
    order.forEach(k => {
      svg += `<path class="series series--${k} ${k === active ? 'is-active' : 'is-muted'}" id="s${k.toUpperCase()}" d="${path(series[k].v)}"/>`;
    });
    ['a','b'].forEach(k => weeks.forEach((w, i) => {
      const s = series[k].v[i], on = k === active;
      const label = `${series[k].name}, неделя ${w}: ${s} ${balls(s)}, ${bandOf(s)} симптомы${notes[w] ? ', ' + notes[w] : ''}`;
      svg += `<g class="pt pt--${k}${on ? '' : ' is-hidden'}" data-k="${k}" data-i="${i}" role="img" tabindex="${on && i === 0 ? 0 : -1}" aria-label="${esc(label)}"><circle class="hit" cx="${x(w)}" cy="${y(s)}" r="22"/><circle class="ring" cx="${x(w)}" cy="${y(s)}" r="10"/><circle class="dot" cx="${x(w)}" cy="${y(s)}" r="4.5"/></g>`;
    }));
    svg += '</svg>';

    const old = $('svg', box); if (old) old.remove();
    box.insertAdjacentHTML('afterbegin', svg);
    box.toggleAttribute('data-narrow', narrow);

    if (!drawn) {
      drawn = true;
      const p = $('#sB', box), len = p.getTotalLength();
      p.style.setProperty('--len', len);
      p.classList.add('draw');
      p.addEventListener('animationend', () => { p.classList.remove('draw'); p.style.removeProperty('--len'); }, {once:true});
    }
  }

  function showTip(g){
    const k = g.dataset.k, i = +g.dataset.i, w = weeks[i], s = series[k].v[i];
    tip.innerHTML = `${tp('Неделя ' + w)}: <b>${s}</b> ${balls(s)}<br>${bandOf(s)} симптомы${notes[w] ? '<br>' + notes[w] : ''}`;
    const r = box.getBoundingClientRect(), cr = g.getBoundingClientRect();
    const cx = cr.left - r.left + cr.width / 2, cy = cr.top - r.top + cr.height / 2 - 4;
    tip.style.left = Math.max(90, Math.min(r.width - 90, cx)) + 'px';
    tip.style.top = cy + 'px';
    tip.classList.add('is-on');
  }
  const hideTip = () => tip.classList.remove('is-on');
  box.addEventListener('mouseover', e => { const g = e.target.closest('.pt'); g ? showTip(g) : hideTip(); });
  box.addEventListener('mouseleave', hideTip);
  box.addEventListener('focusin', e => { const g = e.target.closest('.pt'); if (g) showTip(g); });
  box.addEventListener('focusout', hideTip);
  box.addEventListener('keydown', e => {
    const g = e.target.closest('.pt'); if (!g) return;
    const pts = $$('.pt:not(.is-hidden)', box), i = pts.indexOf(g);
    let n = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = pts[Math.min(i + 1, pts.length - 1)];
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = pts[Math.max(i - 1, 0)];
    if (e.key === 'Home') n = pts[0];
    if (e.key === 'End') n = pts[pts.length - 1];
    if (!n) return;
    e.preventDefault();
    pts.forEach(p => p.setAttribute('tabindex', p === n ? '0' : '-1'));
    n.focus();
  });

  $$('.seg button').forEach(btn => btn.addEventListener('click', () => {
    active = btn.dataset.series;
    $$('.seg button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    hideTip();
    render();
  }));

  const ro = new ResizeObserver(() => {
    const w = Math.floor(box.clientWidth);
    if (w > 0 && w !== width) { width = w; render(); }
  });
  ro.observe(box);
})();

/* ============================================================
   КВАЛИФИКАЦИЯ: вкладки и списки
   ============================================================ */
const tabs = $$('.tab');
function selectTab(t){
  tabs.forEach(x => {
    const on = x === t;
    x.setAttribute('aria-selected', String(on));
    x.tabIndex = on ? 0 : -1;
    document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
  });
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', e => {
    let n = null;
    if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
    if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
    if (e.key === 'Home') n = tabs[0];
    if (e.key === 'End') n = tabs[tabs.length - 1];
    if (n) { e.preventDefault(); selectTab(n); n.focus(); }
  });
});

$('#n-edu').textContent = EDUCATION.length;
$('#n-exp').textContent = EXPERIENCE.length;
$('#n-pub').textContent = PUBLICATIONS.length;
$('#n-cert').textContent = CERTS.length;

const tlItem = e => `
  <li><span class="yr">${esc(e.years)}</span><div>
    ${e.kind ? `<span class="kind">${T(e.kind)}</span>` : ''}
    <h4>${T(e.title)}</h4>
    <p class="tl-org">${T(e.org)}</p>
    ${e.det ? `<p class="det">${T(e.det)}</p>` : ''}
  </div></li>`;
$('#eduList').innerHTML = EDUCATION.map(tlItem).join('');
$('#expList').innerHTML = EXPERIENCE.map(tlItem).join('');

const MONTHS_GEN = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
$('#certList').innerHTML = CERTS.map(c => {
  let st;
  if (c.valid) {
    const [yy, mm] = c.valid.split('-').map(Number);
    st = `<span class="status">${T('действует до ' + MONTHS_GEN[mm - 1] + ' ' + yy)}</span>`;
  } else st = `<span class="status is-perm">бессрочно</span>`;
  return `<tr><td>${T(c.title)}<span class="sub">${T(c.org)}</span></td><td>${T(c.vol)}</td><td>${c.year}</td><td>${st}</td></tr>`;
}).join('');
$('#assocList').innerHTML = ASSOC.map(a => `<div><b>${T(a.name)}</b><span>${T(a.role)}</span></div>`).join('');

/* ---------- Публикации ---------- */
const pubState = {type:'all', q:'', sort:'desc', style:'gost', open:new Set()};
const counts = PUBLICATIONS.reduce((m, p) => (m[p.type] = (m[p.type] || 0) + 1, m), {});
$('#pubFilter').innerHTML =
  `<button class="chip" type="button" data-type="all" aria-pressed="true">Все</button>` +
  Object.entries(PUB_TYPES).filter(([k]) => counts[k]).map(([k, v]) => `<button class="chip" type="button" data-type="${k}" aria-pressed="false">${T(v)} (${counts[k]})</button>`).join('');

function citeGost(p){
  let s = `${p.authors.join(', ')} ${p.title} // ${p.journal}. — ${p.year}.`;
  if (p.vol) s += ` — Т. ${p.vol}`;
  if (p.issue) s += `${p.vol ? ',' : ' —'} № ${p.issue}`;
  if (p.vol || p.issue) s += '.';
  if (p.pages) s += ` — С. ${p.pages}.`;
  return s;
}
function citeApa(p){
  const fmt = n => { const [last, ...ini] = n.split(' '); return `${last}, ${ini.join(' ')}`; };
  const au = p.authors.map(fmt);
  const a = au.length > 1 ? au.slice(0, -1).join(', ') + ', & ' + au[au.length - 1] : au[0];
  let s = `${a} (${p.year}). ${p.title}. ${p.journal}`;
  if (p.vol) s += `, ${p.vol}`;
  if (p.issue) s += `(${p.issue})`;
  if (p.pages) s += `, ${p.pages}`;
  return s + '.';
}
const OWNER = 'Орлова Е. В.';

function renderPubs(){
  const q = pubState.q.trim().toLowerCase();
  const list = PUBLICATIONS.map((p, idx) => ({...p, idx}))
    .filter(p => pubState.type === 'all' || p.type === pubState.type)
    .filter(p => !q || (p.title + ' ' + p.journal + ' ' + p.authors.join(' ')).toLowerCase().includes(q))
    .sort((a, b) => pubState.sort === 'desc' ? b.year - a.year : a.year - b.year);

  $('#pubCount').textContent = `Показано ${list.length} из ${PUBLICATIONS.length}`;
  if (!list.length) {
    $('#pubList').innerHTML = `<li class="empty">${T('По запросу «' + pubState.q + '» ничего не найдено. Попробуйте другое слово или сбросьте фильтр типа.')}</li>`;
    return;
  }
  $('#pubList').innerHTML = list.map(p => {
    const src = [p.vol ? `Т. ${p.vol}` : '', p.issue ? `№ ${p.issue}` : '', p.pages ? `С. ${p.pages}` : ''].filter(Boolean).join(', ');
    const auth = p.authors.map(a => a === OWNER ? `<b>${T(a)}</b>` : T(a)).join(', ');
    const open = pubState.open.has(p.idx);
    return `<li class="pub">
      <div class="pub__yr">${p.year}</div>
      <div>
        <div class="pub__type">${PUB_TYPE_ONE[p.type]}</div>
        <h4>${T(p.title)}</h4>
        <p class="pub__src"><span class="j">${T(p.journal)}</span>${src ? '. ' + T(src) : ''}</p>
        <p class="pub__auth">${auth}</p>
        <div class="pub__act">
          <button class="linkbtn" type="button" data-abs="${p.idx}" aria-expanded="${open}" aria-controls="abs-${p.idx}">${open ? 'Скрыть аннотацию' : 'Аннотация'}</button>
          <button class="linkbtn" type="button" data-cite="${p.idx}">Скопировать цитату</button>
        </div>
        <div class="abs${open ? ' is-open' : ''}" id="abs-${p.idx}" role="region" aria-label="Аннотация"><div><p>${T(p.abstract)}</p></div></div>
      </div>
    </li>`;
  }).join('');
}
$('#pubFilter').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  pubState.type = b.dataset.type;
  $$('#pubFilter .chip').forEach(c => c.setAttribute('aria-pressed', String(c === b)));
  renderPubs();
});
$('#pubSearch').addEventListener('input', e => { pubState.q = e.target.value; renderPubs(); });
$('#pubSort').addEventListener('change', e => { pubState.sort = e.target.value; renderPubs(); });
$('#citeStyle').addEventListener('change', e => { pubState.style = e.target.value; });
$('#pubList').addEventListener('click', async e => {
  const a = e.target.closest('[data-abs]');
  if (a) {
    const i = +a.dataset.abs;
    pubState.open.has(i) ? pubState.open.delete(i) : pubState.open.add(i);
    const open = pubState.open.has(i);
    document.getElementById('abs-' + i).classList.toggle('is-open', open);
    a.setAttribute('aria-expanded', String(open));
    a.textContent = open ? 'Скрыть аннотацию' : 'Аннотация';
    return;
  }
  const c = e.target.closest('[data-cite]');
  if (c) {
    const p = PUBLICATIONS[+c.dataset.cite];
    const text = pubState.style === 'apa' ? citeApa(p) : citeGost(p);
    try { await navigator.clipboard.writeText(text); }
    catch { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
    toast(`Цитата скопирована в формате ${pubState.style === 'apa' ? 'APA 7' : 'ГОСТ'}`);
  }
});
renderPubs();

/* ============================================================
   ВОПРОСЫ
   ============================================================ */
$('#faqList').innerHTML = FAQ.map((f, i) => `
  <div class="faq__item">
    <h3 class="faq__q"><button class="faq__btn" type="button" id="q${i}" aria-expanded="false" aria-controls="a${i}">${T(f.q)}</button></h3>
    <div class="faq__a" id="a${i}" role="region" aria-labelledby="q${i}"><div><p>${T(f.a)}</p></div></div>
  </div>`).join('');
$('#faqList').addEventListener('click', e => {
  const b = e.target.closest('.faq__btn'); if (!b) return;
  const open = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', String(open));
  document.getElementById(b.getAttribute('aria-controls')).classList.toggle('is-open', open);
});

/* ============================================================
   ЗАПИСЬ
   ============================================================ */
const form = $('#bookForm');
const fmtName = {consult:'только консультация', med:'с медикаментозной поддержкой'};
const modeName = {offline:'очно', online:'онлайн'};

function syncForm(){
  const f = form.format.value, m = form.mode.value;
  $('#medsField').hidden = f !== 'med';
  $('#legalNotice').hidden = !(f === 'med' && m === 'online');
  const price = f === 'consult' ? `консультация 60 минут, ${MONEY('6 000')}`
    : m === 'online' ? `контрольный визит 30 минут, ${MONEY('3 500')}` : `первичный приём 90 минут, ${MONEY('8 000')}`;
  $('#formSum').innerHTML = `Вы выбрали: <b>${tp(fmtName[f] + ', ' + modeName[m])}</b><br>${tp(price)}`;
}
form.addEventListener('change', syncForm);
syncForm();

$$('[data-pick]').forEach(b => b.addEventListener('click', () => {
  form.querySelector(`input[name=format][value=${b.dataset.pick}]`).checked = true;
  syncForm();
  document.getElementById('book').scrollIntoView({behavior:'smooth'});
  setTimeout(() => form.querySelector('input[name=format]:checked').focus({preventScroll:true}), 600);
}));

const fName = $('#fName'), fPhone = $('#fPhone'), fEmail = $('#fEmail'), fConsent = $('#fConsent');
function checkName(){ fName.setCustomValidity(fName.value.trim() ? '' : 'Укажите имя'); }
function checkPhone(){ fPhone.setCustomValidity(fPhone.value.replace(/\D/g, '').length >= 10 ? '' : 'Введите номер целиком'); }
const syncAria = el => el.checkValidity() ? el.removeAttribute('aria-invalid') : el.setAttribute('aria-invalid', 'true');
const checks = [[fName, checkName], [fPhone, checkPhone], [fEmail, () => {}]];
checks.forEach(([el, fn]) => {
  el.addEventListener('input', () => { fn(); if (el.hasAttribute('aria-invalid')) syncAria(el); });
  el.addEventListener('blur', () => { fn(); if (el.value || el.required) syncAria(el); });
});
fConsent.addEventListener('change', () => {
  $('#consentErr').classList.toggle('is-on', !fConsent.checked && fConsent.hasAttribute('aria-invalid'));
  if (fConsent.checked) fConsent.removeAttribute('aria-invalid');
});

form.addEventListener('submit', e => {
  e.preventDefault();
  checks.forEach(([el, fn]) => { fn(); syncAria(el); });
  const consentBad = !fConsent.checked;
  fConsent.toggleAttribute('aria-invalid', consentBad);
  $('#consentErr').classList.toggle('is-on', consentBad);
  const firstBad = [fName, fPhone, fEmail].find(i => !i.checkValidity()) || (consentBad ? fConsent : null);
  if (firstBad) { firstBad.focus(); return; }

  const data = Object.fromEntries(new FormData(form));
  data.slots = $$('input[name=slot]:checked', form).map(i => i.value);

  const id = 'З-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000));
  const rows = [
    ['Номер заявки', id],
    ['Формат', fmtName[data.format]],
    ['Где', modeName[data.mode]],
    ['Удобное время', data.slots.length ? data.slots.join(', ') : 'подберём вместе'],
    ['Связь', `${data.channel}, ${data.phone}`]
  ];
  form.innerHTML = `<div class="done" tabindex="-1">
    <h3>Заявка отправлена</h3>
    <p>${T(data.name.trim() + ', спасибо. Администратор свяжется с вами в течение рабочего дня и предложит время приёма.')}</p>
    <dl>${rows.map(([k, v]) => `<dt>${T(k)}</dt><dd>${T(v)}</dd>`).join('')}</dl>
    <p class="after">${T('До приёма соберите имеющиеся выписки и список принимаемых препаратов с дозировками.')}</p>
  </div>`;
  $('.done', form).focus();
});
