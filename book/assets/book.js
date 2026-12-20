/* 서재 공용 ebook runtime (no dependencies). 책마다 meta.js에서 window.BOOK을 정의한다. */

const BOOK = window.BOOK;

const allChapters = BOOK.parts.flatMap(p => p.chapters);
for (const ch of allChapters) {
  ch.id ??= String(ch.n);
  ch.file ??= `ch${String(ch.n).padStart(2, '0')}.html`;
  ch.short ??= String(ch.n);
  ch.long ??= `${ch.n}장`;
}
const current = document.body.dataset.chapter || '';
const partHeading = part => part.title ? `${part.label} · ${part.title}` : part.label;

/* ---------- Theme ---------- */

const THEMES = ['light', 'sepia', 'dark'];
function store(key, value) {
  try { return value === undefined ? localStorage.getItem(key) : localStorage.setItem(key, value); }
  catch { return null; }
}
function applyTheme(t) {
  if (t === 'light') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', t);
}
let theme = store('book-theme') ||
  (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(theme);

document.querySelector('.theme-btn')?.addEventListener('click', () => {
  theme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
  applyTheme(theme);
  store('book-theme', theme);
});

/* ---------- Section ids ---------- */

const sections = [...document.querySelectorAll('.chapter h2')];
sections.forEach((h, i) => { if (!h.id) h.id = `s${i + 1}`; });

/* ---------- Sidebar ---------- */

const sidebar = document.getElementById('sidebar');
if (sidebar) {
  let html = (BOOK.library === false ? '' : `<a class="side-lib" href="../index.html">← 서재로</a>`) + `<a class="side-book" href="index.html">${BOOK.title}</a>`;
  for (const part of BOOK.parts) {
    html += `<div class="side-part">${partHeading(part)}</div><ol>`;
    for (const ch of part.chapters) {
      const inner = `<span class="n">${ch.short}</span><span>${ch.title}</span>`;
      const isCur = ch.id === current;
      html += `<li class="side-ch${isCur ? ' current' : ''}">` +
        (ch.ready ? `<a href="${ch.file}">${inner}</a>` : `<span title="집필 예정">${inner}</span>`);
      if (isCur && sections.length) {
        html += '<div class="side-sec">' + sections.map(h => {
          const label = h.querySelector('.t')?.textContent || h.textContent;
          return `<a href="#${h.id}">${label}</a>`;
        }).join('') + '</div>';
      }
      html += '</li>';
    }
    html += '</ol>';
  }
  sidebar.innerHTML = html;
}

const scrim = document.querySelector('.scrim');
const menuBtn = document.querySelector('.menu-btn');
function setMenu(open) {
  sidebar?.classList.toggle('open', open);
  scrim?.classList.toggle('show', open);
  menuBtn?.setAttribute('aria-expanded', String(open));
}
menuBtn?.addEventListener('click', () => setMenu(!sidebar.classList.contains('open')));
scrim?.addEventListener('click', () => setMenu(false));
sidebar?.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* ---------- Scroll spy & progress ---------- */

const secLinks = sidebar ? [...sidebar.querySelectorAll('.side-sec a')] : [];
const bar = document.querySelector('.progress span');
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  if (bar) bar.style.width = (max > 0 ? Math.min(100, scrollY / max * 100) : 0) + '%';
  if (!secLinks.length) return;
  let active = -1;
  sections.forEach((h, i) => { if (h.getBoundingClientRect().top < innerHeight * 0.3) active = i; });
  secLinks.forEach((a, i) => a.classList.toggle('active', i === active));
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ---------- Footnote previews ---------- */

document.querySelectorAll('sup.fn a').forEach(a => {
  const note = document.querySelector(a.getAttribute('href'));
  if (note) a.title = note.textContent.replace('↩', '').trim();
});

/* ---------- Prev / next ---------- */

const nav = document.getElementById('chapter-nav');
if (nav && current) {
  const ready = allChapters.filter(c => c.ready);
  const i = ready.findIndex(c => c.id === current);
  const prev = ready[i - 1], next = ready[i + 1];
  const link = (c, cls, dir) => `<a class="${cls}" href="${c.file}"><span class="dir">${dir}</span>${c.long} ${c.title}</a>`;
  nav.innerHTML =
    (prev ? link(prev, 'prev', '이전') : `<a class="prev" href="index.html"><span class="dir">처음으로</span>표지와 차례</a>`) +
    (next ? link(next, 'next', '다음') : '');
}

/* ---------- Book TOC (index page) ---------- */

const toc = document.getElementById('book-toc');
if (toc) {
  toc.innerHTML = BOOK.parts.map(part =>
    `<div class="toc-part">${part.label}${part.title ? `<b>${part.title}</b>` : ''}</div><ol>` +
    part.chapters.map(ch => {
      const inner = `<span class="n">${ch.long}</span><span>${ch.title}</span><span class="st">${ch.ready ? '읽기' : '집필 예정'}</span>`;
      return ch.ready
        ? `<li class="ready"><a href="${ch.file}">${inner}</a></li>`
        : `<li><span>${inner}</span></li>`;
    }).join('') + '</ol>'
  ).join('');
}
