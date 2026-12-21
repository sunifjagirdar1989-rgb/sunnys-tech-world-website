document.getElementById('year').textContent = new Date().getFullYear();
const burger = document.getElementById('burger');
burger.addEventListener('click', () => document.querySelector('.nav nav').classList.toggle('open'));
document.querySelectorAll('.nav nav a').forEach(a => a.addEventListener('click', () =>
  document.querySelector('.nav nav').classList.remove('open')));

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// course filter
document.getElementById('filters').addEventListener('click', e => {
  const btn = e.target.closest('.chip'); if (!btn) return;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('on'));
  btn.classList.add('on');
  const f = btn.dataset.f;
  document.querySelectorAll('.course').forEach(card => {
    card.style.display = (f === 'all' || card.dataset.cat.split(' ').includes(f)) ? '' : 'none';
  });
});

// path finder
document.getElementById('pfBtn').addEventListener('click', () => {
  const level = +document.getElementById('pfLevel').value;
  const goal = document.getElementById('pfGoal').value;
  const paths = {
    job: ['DevOps Foundations → Production', 'then AWS/Azure/GCP for Engineers', 'finish with mock interviews built from your labs'],
    grow: ['AWS / Azure / GCP for Engineers', 'add Spec-Driven AI with Kiro', 'bring one real work problem to every session'],
    ai: ['Python, Basics-First (if rusty)', 'AI Infrastructure Essentials', 'then Spec-Driven AI with Kiro for guardrails'],
    lead: ['DevOps Leadership & Interviews', 'plus a platform/FinOps review of your current estate', 'mock panels at leadership level']
  };
  const start = level === 0 ? 'Start basics-first — no shame, that is the fastest route. '
    : level === 1 ? 'You have the base; now build judgement. '
    : 'Skip the basics; go straight to strategy and stories. ';
  document.getElementById('pfOut').textContent =
    start + 'Your path: ' + paths[goal].join(' → ') + '. Send the contact form and mention this path.';
});

// AI sizer (honest tiers, not a sales quote)
document.getElementById('aiBtn').addEventListener('click', () => {
  const work = document.getElementById('aiWork').value;
  const users = +document.getElementById('aiUsers').value;
  let tier;
  if (users >= 200 || work === 'train' && users >= 30)
    tier = 'Server-class GPU infrastructure (or cloud GPUs first). Do not buy before a workload benchmark — get a readiness review.';
  else if (users >= 30 || work === 'train')
    tier = 'A dedicated AI workstation / small GPU server tier, shared by the team, with proper cooling, power and access control.';
  else if (users >= 5)
    tier = 'One capable AI workstation (desktop GPU class) shared via your network, or a small cloud GPU instance to validate demand first.';
  else
    tier = 'Start on your current laptop + cloud/API models. Buy hardware only when usage proves the need.';
  const note = work === 'code'
    ? ' For AI coding, model quality and guardrails matter more than raw GPU — budget for review discipline too.'
    : work === 'chat'
    ? ' For RAG/chat, data quality and retrieval design beat bigger GPUs almost every time.'
    : '';
  document.getElementById('aiOut').textContent = tier + note +
    ' Want exact sizing for your workload? Use the contact form — honest numbers before you spend.';
});

// readiness score
document.getElementById('ckBtn').addEventListener('click', () => {
  const boxes = [...document.querySelectorAll('#checks input')];
  const score = boxes.filter(b => b.checked).length;
  const msg = score === 6 ? 'Production-grade. Now optimise cost and speed.'
    : score >= 4 ? 'Solid base. Close the remaining gaps before they page you at 3am.'
    : score >= 2 ? 'Risky. The unchecked items are exactly where outages and surprise bills come from.'
    : 'Start with the spec: infra in code + tested backups. Everything else builds on that.';
  document.getElementById('ckOut').textContent = `Score: ${score}/6 — ${msg}`;
});
