/* ══════════════════════════════════════════════════
   THE TRUSTED ADVISOR — trusted.js
   GSAP animations · Calendário fiscal · Calculadoras
   Formulário · Nav · Cookies
   ══════════════════════════════════════════════════ */

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────────
   REDUCED MOTION CHECK
   All animations respect prefers-reduced-motion
───────────────────────────────────────────────── */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ─────────────────────────────────────────────────
   FISCAL CALENDAR DATA
───────────────────────────────────────────────── */
const FISCAL_OBLIGATIONS = {
  0: [ // Janeiro
    { day: 7,  name: 'FGTS — Competência Dez/Ant.', desc: 'Recolhimento mensal obrigatório', urgency: 'ok' },
    { day: 10, name: 'DAS — MEI', desc: 'Simples Nacional para MEI', urgency: 'ok' },
    { day: 15, name: 'INSS Contribuinte Individual', desc: 'GPS — código 1007', urgency: 'soon' },
    { day: 20, name: 'IRRF / INSS Empregados', desc: 'Retenção folha de dezembro', urgency: 'soon' },
    { day: 25, name: 'GPS — Empresa (Regime Simples)', desc: 'INSS patronal Simples Nacional', urgency: 'urgent' },
    { day: 31, name: 'IRPF — Carnê-Leão Dez', desc: 'Profissionais autônomos', urgency: 'urgent' },
  ],
  1: [ // Fevereiro
    { day: 7,  name: 'FGTS — Competência Jan', desc: 'Recolhimento mensal obrigatório', urgency: 'ok' },
    { day: 10, name: 'DAS — MEI', desc: 'Simples Nacional para MEI', urgency: 'ok' },
    { day: 14, name: 'IRRF / INSS Empregados', desc: 'Retenção folha de janeiro', urgency: 'soon' },
    { day: 20, name: 'DCTF Mensal', desc: 'Declaração de Débitos e Créditos Tributários', urgency: 'soon' },
    { day: 28, name: 'Entrega da RAIS', desc: 'Relação Anual de Informações Sociais', urgency: 'urgent' },
  ],
  2: [ // Março
    { day: 7,  name: 'FGTS — Competência Fev', desc: 'Recolhimento mensal obrigatório', urgency: 'ok' },
    { day: 10, name: 'DAS — MEI', desc: 'Simples Nacional para MEI', urgency: 'ok' },
    { day: 15, name: 'INSS Contribuinte Individual', desc: 'GPS — código 1007', urgency: 'soon' },
    { day: 20, name: 'IRRF / INSS Empregados', desc: 'Retenção folha de fevereiro', urgency: 'soon' },
    { day: 31, name: 'Entrega ECF', desc: 'Escrituração Contábil Fiscal — prazo final', urgency: 'urgent' },
  ],
  3: [ // Abril
    { day: 7,  name: 'FGTS — Competência Mar', desc: 'Recolhimento mensal obrigatório', urgency: 'ok' },
    { day: 10, name: 'DAS — MEI', desc: 'Simples Nacional para MEI', urgency: 'ok' },
    { day: 15, name: 'IRPF — Carnê-Leão Mar', desc: 'Profissionais autônomos', urgency: 'soon' },
    { day: 20, name: 'IRRF / INSS Empregados', desc: 'Retenção folha de março', urgency: 'soon' },
    { day: 30, name: 'IRPF — Declaração Anual', desc: 'Prazo final Imposto de Renda Pessoa Física', urgency: 'urgent' },
  ],
  4: [ // Maio
    { day: 7,  name: 'FGTS — Competência Abr', desc: 'Recolhimento mensal obrigatório', urgency: 'ok' },
    { day: 10, name: 'DAS — MEI', desc: 'Simples Nacional para MEI', urgency: 'ok' },
    { day: 15, name: 'EFD-Reinf', desc: 'Escrituração Fiscal Digital de Retenções', urgency: 'soon' },
    { day: 20, name: 'IRRF / INSS Empregados', desc: 'Retenção folha de abril', urgency: 'soon' },
    { day: 31, name: 'DIRF — Declaração', desc: 'Declaração do Imposto sobre a Renda Retido', urgency: 'urgent' },
  ],
  5: [ // Junho
    { day: 7,  name: 'FGTS — Competência Mai', desc: 'Recolhimento mensal obrigatório', urgency: 'ok' },
    { day: 10, name: 'DAS — MEI', desc: 'Simples Nacional para MEI', urgency: 'ok' },
    { day: 15, name: 'INSS Contribuinte Individual', desc: 'GPS — código 1007', urgency: 'soon' },
    { day: 20, name: 'IRRF / INSS Empregados', desc: 'Retenção folha de maio', urgency: 'soon' },
  ],
  6: [ // Julho
    { day: 7,  name: 'FGTS — Competência Jun', desc: 'Recolhimento mensal obrigatório', urgency: 'ok' },
    { day: 10, name: 'DAS — MEI', desc: 'Simples Nacional para MEI', urgency: 'ok' },
    { day: 15, name: 'ECD — Entrega', desc: 'Escrituração Contábil Digital', urgency: 'soon' },
    { day: 20, name: 'IRRF / INSS Empregados', desc: 'Retenção folha de junho', urgency: 'soon' },
    { day: 31, name: 'PGDAS-D — Declaração', desc: 'Programa Gerador do Documento de Arrecadação', urgency: 'urgent' },
  ],
  7: [ // Agosto
    { day: 7,  name: 'FGTS — Competência Jul', desc: 'Recolhimento mensal obrigatório', urgency: 'ok' },
    { day: 10, name: 'DAS — MEI', desc: 'Simples Nacional para MEI', urgency: 'ok' },
    { day: 15, name: 'INSS Contribuinte Individual', desc: 'GPS — código 1007', urgency: 'soon' },
    { day: 20, name: 'IRRF / INSS Empregados', desc: 'Retenção folha de julho', urgency: 'soon' },
  ],
  8: [ // Setembro
    { day: 7,  name: 'FGTS — Competência Ago', desc: 'Recolhimento mensal obrigatório', urgency: 'ok' },
    { day: 10, name: 'DAS — MEI', desc: 'Simples Nacional para MEI', urgency: 'ok' },
    { day: 20, name: 'IRRF / INSS Empregados', desc: 'Retenção folha de agosto', urgency: 'soon' },
    { day: 30, name: 'DCTF — Entrega', desc: 'Declaração Débitos e Créditos PJ', urgency: 'urgent' },
  ],
  9: [ // Outubro
    { day: 7,  name: 'FGTS — Competência Set', desc: 'Recolhimento mensal obrigatório', urgency: 'ok' },
    { day: 10, name: 'DAS — MEI', desc: 'Simples Nacional para MEI', urgency: 'ok' },
    { day: 15, name: 'IRPF — Cota IRPF', desc: 'Imposto de Renda — cota única ou parcelas', urgency: 'soon' },
    { day: 20, name: 'IRRF / INSS Empregados', desc: 'Retenção folha de setembro', urgency: 'soon' },
    { day: 31, name: 'EFD-Contribuições', desc: 'Escrituração Fiscal Digital do PIS e COFINS', urgency: 'urgent' },
  ],
  10: [ // Novembro
    { day: 7,  name: 'FGTS — Competência Out', desc: 'Recolhimento mensal obrigatório', urgency: 'ok' },
    { day: 10, name: 'DAS — MEI', desc: 'Simples Nacional para MEI', urgency: 'ok' },
    { day: 15, name: 'INSS Contribuinte Individual', desc: 'GPS — código 1007', urgency: 'soon' },
    { day: 20, name: 'IRRF / INSS Empregados', desc: 'Retenção folha de outubro', urgency: 'soon' },
    { day: 30, name: 'Parcelamento de Débitos', desc: 'Prazo REFIS/PERT parcelas mensais', urgency: 'urgent' },
  ],
  11: [ // Dezembro
    { day: 7,  name: 'FGTS — Competência Nov', desc: 'Recolhimento mensal obrigatório', urgency: 'ok' },
    { day: 10, name: 'DAS — MEI', desc: 'Simples Nacional para MEI', urgency: 'ok' },
    { day: 13, name: '13º Salário — 2ª Parcela', desc: 'Pagamento obrigatório até esta data', urgency: 'soon' },
    { day: 20, name: 'IRRF / INSS Empregados', desc: 'Retenção folha de novembro', urgency: 'soon' },
    { day: 20, name: 'Férias Coletivas — Aviso', desc: '30 dias de antecedência p/ DRT', urgency: 'soon' },
    { day: 31, name: 'Inventário de Estoque', desc: 'Balanço anual obrigatório', urgency: 'urgent' },
  ],
};

const MONTHS = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const MONTHS_SHORT = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];

/* ═══════════════════════════════════════════════════
   COOKIE BANNER (LGPD)
═══════════════════════════════════════════════════ */
(function initCookies() {
  const banner = document.getElementById('cookieBanner');
  if (!banner) return;
  const accepted = localStorage.getItem('ta_cookies');

  if (!accepted) {
    setTimeout(() => banner.classList.add('visible'), 1200);
  } else {
    banner.classList.add('hidden');
  }

  document.getElementById('cookieAccept')?.addEventListener('click', () => {
    localStorage.setItem('ta_cookies', 'accepted');
    banner.classList.remove('visible');
    setTimeout(() => banner.classList.add('hidden'), 450);
  });
  document.getElementById('cookieReject')?.addEventListener('click', () => {
    localStorage.setItem('ta_cookies', 'rejected');
    banner.classList.remove('visible');
    setTimeout(() => banner.classList.add('hidden'), 450);
  });
})();

/* ═══════════════════════════════════════════════════
   NAV
═══════════════════════════════════════════════════ */
const nav    = document.getElementById('nav');
const burger = document.getElementById('navBurger');
const menu   = document.getElementById('navMenu');

ScrollTrigger.create({
  start: '60px top',
  onEnter:     () => nav.classList.add('scrolled'),
  onLeaveBack: () => nav.classList.remove('scrolled'),
});

burger?.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

menu?.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    burger?.classList.remove('open');
    burger?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

/* ═══════════════════════════════════════════════════
   HERO ENTRANCE
═══════════════════════════════════════════════════ */
(function heroEntrance() {
  if (prefersReducedMotion) return;

  gsap.set(['.hero__badge', '.hero__title', '.hero__sub', '.hero__actions', '.hero__stats'], {
    opacity: 0, y: 24,
  });

  const tl = gsap.timeline({ delay: 0.15 });
  tl.to('.hero__badge',   { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' })
    .to('.hero__title',   { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.3')
    .to('.hero__sub',     { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' }, '-=0.45')
    .to('.hero__actions', { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }, '-=0.35')
    .to('.hero__stats',   { opacity: 1, y: 0, duration: 0.7, ease: 'back.out(1.4)' }, '-=0.3');
})();

/* ═══════════════════════════════════════════════════
   SCROLL REVEAL HELPER
   fromTo + immediateRender:false — never pre-hides
═══════════════════════════════════════════════════ */
function reveal(selector, from, to, trigger, start = 'top 85%') {
  if (prefersReducedMotion) return;
  const els = typeof selector === 'string'
    ? [...document.querySelectorAll(selector)]
    : Array.isArray(selector) ? selector : [selector];
  if (!els.length) return;
  const trig = trigger || els[0];

  gsap.fromTo(els,
    { ...from, immediateRender: false },
    { ...to, scrollTrigger: { trigger: trig, start, once: true } }
  );
}

/* ─────────────────────────────────────────────────
   Section-by-section scroll animations
───────────────────────────────────────────────── */
function initScrollAnimations() {

  // Trust bar items
  reveal('.trust-item', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: 'power2.out' }, '.trust-bar');

  // "Por que nós" cards — individual triggers prevent stale once:true
  document.querySelectorAll('.porque-card').forEach((card, i) => {
    reveal(card, { opacity: 0, y: 35 }, { opacity: 1, y: 0, duration: 0.6, delay: i * 0.1, ease: 'power2.out' }, card);
  });

  // Service cards
  document.querySelectorAll('.service-card').forEach((card, i) => {
    reveal(card, { opacity: 0, x: i % 2 === 0 ? -30 : 30 }, { opacity: 1, x: 0, duration: 0.65, delay: i * 0.12, ease: 'power3.out' }, '.servicos__grid', 'top 82%');
  });

  // Calendar section
  reveal('.calendario__month-nav', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }, '.calendario');
  reveal('.calendario__cta-box', { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' }, '.calendario__cta-box');

  // Calculadora
  reveal('.calc__tabs', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }, '.calculadoras');

  // Portal
  reveal('.portal__text > *', { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, '.portal__inner', 'top 80%');
  reveal('.portal__visual', { opacity: 0, x: 40, scale: 0.96 }, { opacity: 1, x: 0, scale: 1, duration: 0.75, ease: 'power3.out' }, '.portal__inner', 'top 80%');

  // Sobre
  reveal('.sobre__img-wrap', { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }, '.sobre__inner', 'top 80%');
  reveal('.sobre__content > *', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, '.sobre__content', 'top 82%');

  // Blog
  reveal('.blog-card--featured', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '.blog__grid');
  document.querySelectorAll('.blog-card-sm').forEach((el, i) => {
    reveal(el, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.5, delay: i * 0.08, ease: 'power2.out' }, el);
  });

  // Contato
  reveal('.contato__info > *', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out' }, '.contato__info', 'top 82%');
  reveal('.contato__form', { opacity: 0, y: 30, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.2)' }, '.contato__form', 'top 84%');
}

/* ═══════════════════════════════════════════════════
   COUNT-UP ANIMATION
═══════════════════════════════════════════════════ */
function initCountUp() {
  document.querySelectorAll('.hero__stat-num').forEach(el => {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (isNaN(target)) return;

    if (prefersReducedMotion) {
      el.textContent = target + suffix;
      return;
    }

    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 2,
      delay: 0.9,
      ease: 'power2.out',
      onUpdate() { el.textContent = Math.round(obj.val) + suffix; },
    });
  });
}

/* ═══════════════════════════════════════════════════
   CALENDÁRIO FISCAL
═══════════════════════════════════════════════════ */
(function initCalendario() {
  const titleEl = document.getElementById('calTitle');
  const listEl  = document.getElementById('calList');
  const prevBtn = document.getElementById('calPrev');
  const nextBtn = document.getElementById('calNext');
  if (!titleEl || !listEl) return;

  const today = new Date();
  let viewMonth = today.getMonth();
  let viewYear  = today.getFullYear();

  function urgencyClass(urgency) {
    return urgency === 'urgent' ? 'cal-item--urgent'
         : urgency === 'soon'   ? 'cal-item--soon'
         : 'cal-item--ok';
  }
  function badgeClass(urgency) {
    return urgency === 'urgent' ? 'cal-badge--urgent'
         : urgency === 'soon'   ? 'cal-badge--soon'
         : 'cal-badge--ok';
  }
  function badgeLabel(urgency) {
    return urgency === 'urgent' ? 'Urgente'
         : urgency === 'soon'   ? 'Em breve'
         : 'Próximo';
  }

  function renderCal() {
    const obligations = FISCAL_OBLIGATIONS[viewMonth] || [];
    titleEl.textContent = `${MONTHS[viewMonth]} de ${viewYear}`;

    listEl.innerHTML = obligations.map(ob => `
      <div class="cal-item ${urgencyClass(ob.urgency)}" role="listitem">
        <div class="cal-item__day">
          <span class="cal-item__day-num">${String(ob.day).padStart(2,'0')}</span>
          <span class="cal-item__day-mon">${MONTHS_SHORT[viewMonth]}</span>
        </div>
        <div>
          <div class="cal-item__name">${ob.name}</div>
          <div class="cal-item__desc">${ob.desc}</div>
        </div>
        <span class="cal-badge ${badgeClass(ob.urgency)}" aria-label="${badgeLabel(ob.urgency)}">${badgeLabel(ob.urgency)}</span>
      </div>
    `).join('');

    // Staggered list animation
    if (!prefersReducedMotion) {
      gsap.fromTo('.cal-item',
        { opacity: 0, x: -16, immediateRender: false },
        { opacity: 1, x: 0, stagger: 0.06, duration: 0.4, ease: 'power2.out' }
      );
    }
  }

  prevBtn?.addEventListener('click', () => {
    viewMonth = viewMonth === 0 ? 11 : viewMonth - 1;
    if (viewMonth === 11) viewYear--;
    renderCal();
  });
  nextBtn?.addEventListener('click', () => {
    viewMonth = viewMonth === 11 ? 0 : viewMonth + 1;
    if (viewMonth === 0) viewYear++;
    renderCal();
  });

  renderCal();
})();

/* ═══════════════════════════════════════════════════
   CALCULADORAS
═══════════════════════════════════════════════════ */
// Tab switching
document.querySelectorAll('.calc__tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    document.querySelectorAll('.calc__tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    document.querySelectorAll('.calc__panel').forEach(p => {
      p.classList.remove('active');
      p.hidden = true;
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    const panel = document.getElementById(`tab${target.charAt(0).toUpperCase() + target.slice(1)}`);
    if (panel) { panel.classList.add('active'); panel.hidden = false; }
  });
});

// ── SIMULADOR DE IMPOSTOS ──
document.getElementById('calcImpostosBtn')?.addEventListener('click', () => {
  const fat    = parseFloat(document.getElementById('calcFaturamento').value) || 0;
  const regime = document.getElementById('calcRegime').value;
  const atv    = document.getElementById('calcAtividade').value;
  const result = document.getElementById('calcImpostosResult');
  const items  = document.getElementById('calcImpostosItems');
  const total  = document.getElementById('calcImpostosTotal');

  if (fat <= 0) {
    document.getElementById('calcFaturamento').focus();
    return;
  }

  let taxes = [];
  if (regime === 'mei') {
    taxes = [{ name: 'DAS — MEI', rate: 0, val: atv === 'comercio' ? 67 : atv === 'industria' ? 71 : 76 }];
  } else if (regime === 'simples') {
    const r = atv === 'servicos' ? 0.06 : 0.04;
    taxes = [
      { name: 'DAS (Simples Nacional)', rate: r * 100, val: fat * r },
    ];
  } else if (regime === 'presumido') {
    const pis     = fat * 0.0065;
    const cofins  = fat * 0.03;
    const irpj    = fat * (atv === 'servicos' ? 0.32 : 0.08) * 0.15;
    const csll    = fat * (atv === 'servicos' ? 0.32 : 0.12) * 0.09;
    const iss_icms = fat * 0.05;
    taxes = [
      { name: 'PIS', rate: 0.65, val: pis },
      { name: 'COFINS', rate: 3.0, val: cofins },
      { name: 'IRPJ', rate: null, val: irpj },
      { name: 'CSLL', rate: null, val: csll },
      { name: atv === 'servicos' ? 'ISS (est.)' : 'ICMS (est.)', rate: 5.0, val: iss_icms },
    ];
  } else {
    const pis    = fat * 0.0165;
    const cofins = fat * 0.076;
    const irpj   = fat * 0.25 * 0.12;
    const csll   = fat * 0.09 * 0.12;
    taxes = [
      { name: 'PIS', rate: 1.65, val: pis },
      { name: 'COFINS', rate: 7.6, val: cofins },
      { name: 'IRPJ (est.)', rate: null, val: irpj },
      { name: 'CSLL (est.)', rate: null, val: csll },
    ];
  }

  const fmt = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const sum = taxes.reduce((a, t) => a + t.val, 0);

  items.innerHTML = taxes.map(t => `
    <div class="calc__result-row">
      <span>${t.name}${t.rate != null ? ` (${t.rate}%)` : ''}</span>
      <span>${fmt(t.val)}</span>
    </div>
  `).join('');
  total.textContent = fmt(sum);
  result.hidden = false;
});

// ── CUSTO DE FUNCIONÁRIO ──
document.getElementById('calcFuncBtn')?.addEventListener('click', () => {
  const sal    = parseFloat(document.getElementById('calcSalario').value) || 0;
  const regime = document.getElementById('calcJornada').value;
  const result = document.getElementById('calcFuncResult');
  const items  = document.getElementById('calcFuncItems');
  const total  = document.getElementById('calcFuncTotal');

  if (sal <= 0) {
    document.getElementById('calcSalario').focus();
    return;
  }

  const mult = regime === 'parcial' ? 0.5 : 1;
  const base = sal;
  const fgts  = base * 0.08;
  const inss  = base * 0.20;
  const ferias = base / 12;
  const terco  = ferias / 3;
  const dec13  = base / 12;
  const rat    = base * 0.03;
  const outros = base * 0.058;
  const totalCusto = base + fgts + inss + ferias + terco + dec13 + rat + outros;

  const fmt = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const costs = [
    { name: 'Salário Bruto', val: base },
    { name: 'FGTS (8%)', val: fgts },
    { name: 'INSS Patronal (20%)', val: inss },
    { name: 'Provisão Férias', val: ferias },
    { name: '1/3 Constitucional Férias', val: terco },
    { name: 'Provisão 13º Salário', val: dec13 },
    { name: 'RAT (3% est.)', val: rat },
    { name: 'Outros encargos (5,8%)', val: outros },
  ];

  items.innerHTML = costs.map(c => `
    <div class="calc__result-row">
      <span>${c.name}</span>
      <span>${fmt(c.val)}</span>
    </div>
  `).join('');
  total.textContent = fmt(totalCusto);
  result.hidden = false;
});

/* ═══════════════════════════════════════════════════
   LEAD FORM
═══════════════════════════════════════════════════ */
document.getElementById('leadForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const form   = e.target;
  const nome   = document.getElementById('fNome');
  const tel    = document.getElementById('fTel');
  const email  = document.getElementById('fEmail');
  const lgpd   = document.getElementById('fLgpd');
  const status = document.getElementById('formStatus');
  const btn    = document.getElementById('formSubmit');

  // Clear previous errors
  [nome, tel, email].forEach(f => f.classList.remove('error'));

  let valid = true;
  if (!nome.value.trim())  { nome.classList.add('error');  nome.focus(); valid = false; }
  if (!tel.value.trim())   { tel.classList.add('error');   if (valid) tel.focus(); valid = false; }
  if (!email.value.trim() || !email.value.includes('@')) { email.classList.add('error'); if (valid) email.focus(); valid = false; }
  if (!lgpd.checked) {
    status.textContent = 'Por favor, aceite a Política de Privacidade para prosseguir.';
    status.style.color = 'var(--error)';
    valid = false;
  }
  if (!valid) return;

  const servico  = document.getElementById('fServico').value || 'Não informado';
  const empresa  = document.getElementById('fEmpresa').value || 'Não informada';
  const mensagem = document.getElementById('fMensagem').value || '';

  const msg = encodeURIComponent(
    `Olá, gostaria de solicitar um orçamento para os serviços contábeis da minha empresa.\n\n` +
    `*Nome:* ${nome.value.trim()}\n` +
    `*Empresa:* ${empresa}\n` +
    `*Telefone:* ${tel.value.trim()}\n` +
    `*E-mail:* ${email.value.trim()}\n` +
    `*Serviço:* ${servico}\n` +
    (mensagem ? `*Mensagem:* ${mensagem}` : '')
  );

  window.open(`https://wa.me/5511999999999?text=${msg}`, '_blank');

  // Success feedback
  const origText = btn.innerHTML;
  btn.textContent = '✓ Solicitação enviada! Entraremos em contato em breve.';
  btn.style.background = 'var(--emerald-h)';
  btn.disabled = true;
  status.textContent = 'Redirecionando para o WhatsApp...';
  status.style.color = 'var(--emerald)';

  setTimeout(() => {
    btn.innerHTML = origText;
    btn.style.background = '';
    btn.disabled = false;
    status.textContent = '';
    form.reset();
  }, 5000);
});

/* ═══════════════════════════════════════════════════
   SMOOTH SCROLL
═══════════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - (nav?.offsetHeight || 72) - 12;
    window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
});

/* ═══════════════════════════════════════════════════
   WHATSAPP FLOAT
═══════════════════════════════════════════════════ */
(function initWAFloat() {
  const wa = document.querySelector('.wa-float');
  if (!wa || prefersReducedMotion) return;
  gsap.set(wa, { scale: 0, opacity: 0 });
  gsap.to(wa, { scale: 1, opacity: 1, duration: 0.55, delay: 2, ease: 'back.out(1.7)' });
  setInterval(() => {
    gsap.fromTo(wa, { scale: 1 }, { scale: 1.08, duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.inOut' });
  }, 8000);
})();

/* ═══════════════════════════════════════════════════
   INIT — ordered execution
═══════════════════════════════════════════════════ */
initScrollAnimations();
initCountUp();
