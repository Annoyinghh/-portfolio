import { useEffect, useRef, useState } from 'react';
import { pages, profile } from '../data/site.js';
import { Arrow } from './Marks.jsx';

const two = number => String(number).padStart(2, '0');
const nav = [['experience', '经历'], ['works', '作品'], ['stack', '技术栈'], ['about', '关于']];
const standalone = ['top', 'experience', 'stack', 'about'];
const pageIndex = hash => pages.findIndex(item => item.id === decodeURIComponent(hash.slice(1)));

function cloneSheet(sheet) {
  const copy = sheet.cloneNode(true);
  copy.removeAttribute('id');
  copy.removeAttribute('tabindex');
  copy.setAttribute('aria-hidden', 'true');
  copy.classList.add('turn-clone');
  copy.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
  copy.querySelectorAll('[data-reveal]').forEach(node => { node.dataset.in = 'true'; });
  if (copy.classList.contains('cover')) copy.dataset.ready = 'true';
  copy.querySelectorAll('a, button, input, select, textarea').forEach(node => { node.tabIndex = -1; });
  return copy;
}

export default function Chrome() {
  const [current, setCurrent] = useState(0);
  const [edgeHint, setEdgeHint] = useState(null);
  const foot = useRef(null);
  const stage = useRef(null);
  const page = pages[current];
  const before = pages[current - 1];
  const after = pages[current + 1];
  const section = standalone.includes(page.id) ? page.id : 'works';
  const leftPages = current;
  const rightPages = pages.length - 1 - current;

  useEffect(() => {
    const book = document.querySelector('.book');
    const sheets = [...book.children];
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const wheel = { sum: 0, last: 0, spent: false, lockUntil: 0 };
    let index = 0, frame = 0, settle = 0, turnTimer = 0, hintTimer = 0;

    function clearTurn() {
      clearTimeout(turnTimer);
      turnTimer = 0;
      if (stage.current) {
        stage.current.replaceChildren();
        stage.current.dataset.turning = '';
      }
    }

    function flashHint(side) {
      setEdgeHint(side);
      clearTimeout(hintTimer);
      hintTimer = setTimeout(() => setEdgeHint(null), 420);
    }

    function playTurn(fromIndex, toIndex, fromScroll) {
      const host = stage.current;
      if (!host) return;
      clearTurn();

      const forward = toIndex > fromIndex;
      const multi = Math.abs(toIndex - fromIndex) > 1;
      const duration = multi ? 480 : 640;

      host.dataset.turning = forward ? 'next' : 'prev';
      host.style.setProperty('--turn-ms', `${duration}ms`);

      // Cast shadow sweeping across the revealed page underneath
      const cast = document.createElement('div');
      cast.className = `turn-cast ${forward ? 'is-next' : 'is-prev'}`;

      // For backward turn, keep outgoing page visible underneath while previous page folds back onto it
      if (!forward) {
        const under = document.createElement('div');
        under.className = 'turn-under';
        const underClone = cloneSheet(sheets[fromIndex]);
        under.appendChild(underClone);
        host.appendChild(under);
        underClone.scrollTop = fromScroll;
      }

      host.appendChild(cast);

      // Optional trailing paper leaf for multi-page riffle jumps
      if (multi) {
        const riffle = document.createElement('div');
        riffle.className = `turn-leaf turn-riffle ${forward ? 'is-next' : 'is-prev'}`;
        riffle.innerHTML = '<div class="turn-face turn-front turn-blank"></div><div class="turn-face turn-back"></div>';
        host.appendChild(riffle);
      }

      // Primary 3D turning leaf carrying the actual page content
      const leaf = document.createElement('div');
      leaf.className = `turn-leaf ${forward ? 'is-next' : 'is-prev'}`;

      const front = document.createElement('div');
      front.className = 'turn-face turn-front';
      const pageClone = cloneSheet(sheets[forward ? fromIndex : toIndex]);
      front.appendChild(pageClone);

      const sheen = document.createElement('div');
      sheen.className = 'turn-sheen';
      front.appendChild(sheen);

      const back = document.createElement('div');
      back.className = 'turn-face turn-back';
      const versoFolio = document.createElement('span');
      versoFolio.className = 'turn-verso-folio label';
      const versoPage = pages[forward ? fromIndex : toIndex];
      versoFolio.textContent = `P. ${two((forward ? fromIndex : toIndex) + 1)} · ${versoPage.name}`;
      back.appendChild(versoFolio);

      leaf.append(front, back);
      host.appendChild(leaf);

      if (forward) pageClone.scrollTop = fromScroll;

      turnTimer = setTimeout(clearTurn, duration + 90);
    }

    function read() {
      const sheet = sheets[index];
      const long = sheet.scrollHeight - sheet.clientHeight > 4;
      foot.current.style.setProperty('--read', long ? (sheet.scrollTop + sheet.clientHeight) / sheet.scrollHeight : 0);
    }

    function arrive() {
      const next = Math.round(book.scrollLeft / book.clientWidth);
      if (next !== index && sheets[next]) {
        index = next;
        setCurrent(next);
        if (!sheets[next].contains(document.activeElement)) sheets[next].focus({ preventScroll: true });
        history.replaceState(null, '', next ? `#${pages[next].id}` : window.location.pathname + window.location.search);
        read();
      }
      clearTimeout(settle);
      settle = setTimeout(() => sheets.forEach((sheet, order) => {
        if (order !== index) sheet.scrollTop = 0;
      }), 220);
    }

    function go(next, mode) {
      if (next < 0 || next >= sheets.length || next === index) return;
      const fromIndex = index;
      const fromScroll = sheets[fromIndex].scrollTop;
      sheets[next].scrollTop = 0;
      setEdgeHint(null);

      book.scrollTo({ left: next * book.clientWidth, behavior: 'instant' });
      arrive();

      if (mode !== 'silent' && !calm.matches) {
        playTurn(fromIndex, next, fromScroll);
      } else {
        clearTurn();
      }
    }

    function onScroll(event) {
      if (event.target === sheets[index]) read();
      else if (event.target === book) {
        frame ||= requestAnimationFrame(() => {
          frame = 0;
          arrive();
        });
      }
    }

    function onTouchStart() {
      clearTurn();
    }

    function onClick(event) {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest('a[href^="#"]');
      const next = link ? pageIndex(link.hash) : -1;
      if (next < 0) return;
      event.preventDefault();
      go(next, Math.abs(next - index) === 1 ? 'turn' : 'jump');
    }

    function onKey(event) {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (document.querySelector('dialog[open]') || event.target.closest('input, textarea, select')) return;
      event.preventDefault();
      go(index + step, 'turn');
    }

    // 短页轻滚直接翻页；长页滚到页尾/页首后停顿片刻再滚即翻页，并触发书角微翘提示。
    function onWheel(event) {
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || document.querySelector('dialog[open]')) return;
      const now = performance.now();
      if (now < wheel.lockUntil) return;
      if (event.timeStamp - wheel.last > 190) {
        wheel.sum = 0;
        wheel.spent = false;
      }
      wheel.last = event.timeStamp;

      const sheet = sheets[index];
      const down = event.deltaY > 0;
      const target = index + (down ? 1 : -1);
      if (target < 0 || target >= sheets.length) return;

      const scrollable = sheet.scrollHeight - sheet.clientHeight > 6;
      const edge = !scrollable || (down ? sheet.scrollTop + sheet.clientHeight >= sheet.scrollHeight - 2 : sheet.scrollTop <= 0);
      if (!edge) {
        wheel.spent = true;
        return;
      }
      if (wheel.spent) {
        flashHint(down ? 'next' : 'prev');
        return;
      }

      wheel.sum += event.deltaMode ? event.deltaY * 40 : event.deltaY;
      flashHint(down ? 'next' : 'prev');
      const threshold = scrollable ? 84 : 62;
      if (Math.abs(wheel.sum) < threshold) return;

      wheel.spent = true;
      wheel.sum = 0;
      wheel.lockUntil = now + 520;
      go(target, 'turn');
    }

    function onHash() {
      const next = pageIndex(window.location.hash);
      if (next >= 0) go(next, 'silent');
    }

    sheets.forEach(sheet => { sheet.tabIndex = -1; });
    onHash();
    arrive();
    sheets[index].focus({ preventScroll: true });
    read();

    book.addEventListener('scroll', onScroll, { capture: true, passive: true });
    book.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('wheel', onWheel, { passive: true });
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('resize', read);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle);
      clearTimeout(hintTimer);
      clearTurn();
      book.removeEventListener('scroll', onScroll, { capture: true });
      book.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('wheel', onWheel);
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('resize', read);
    };
  }, []);

  return (
    <>
      <header className="bar">
        <a className="bar-brand" href="#top" aria-label={`${profile.name}，回到封面`}>{profile.name}</a>
        <p className="bar-folio" aria-hidden="true">
          <b>P. {two(current + 1)} / {two(pages.length)}</b>{page.name}
        </p>
        <nav className="bar-nav" aria-label="主导航">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={section === id ? 'true' : undefined}>{label}</a>
          ))}
        </nav>
        <a className="bar-resume" href={profile.resumeUrl} target="_blank" rel="noreferrer">
          简历 <Arrow dir="up-right" />
        </a>
      </header>

      <div className="book-frame" aria-hidden="true"
        style={{ '--left-pages': leftPages, '--right-pages': rightPages }}>
        <span className="book-spine" />
        <span className="book-stack book-stack-left" />
        <span className="book-stack book-stack-right" />
      </div>

      <div ref={stage} className="turn-stage" aria-hidden="true" />

      {before && (
        <a className="corner-turn corner-prev" href={`#${before.id}`}
          data-hint={edgeHint === 'prev' || undefined}
          aria-label={`翻到上一页：${before.name}`}>
          <span className="corner-peel" aria-hidden="true" />
          <span className="corner-label label">
            <Arrow dir="left" /> P. {two(current)} {before.name}
          </span>
        </a>
      )}

      {after && (
        <a className="corner-turn corner-next" href={`#${after.id}`}
          data-hint={edgeHint === 'next' || undefined}
          aria-label={`翻到下一页：${after.name}`}>
          <span className="corner-peel" aria-hidden="true" />
          <span className="corner-label label">
            P. {two(current + 2)} {after.name} <Arrow />
          </span>
        </a>
      )}

      <nav ref={foot} className="foot" aria-label="翻页">
        {before ? (
          <a className="foot-step" href={`#${before.id}`} rel="prev">
            <Arrow dir="left" /><span>上一页</span><b>{before.name}</b>
          </a>
        ) : <i />}
        <div className="ruler" aria-hidden="true">
          {pages.map((item, index) => (
            <a key={item.id} href={`#${item.id}`} tabIndex={-1} aria-current={index === current ? 'true' : undefined}>
              <span>{two(index + 1)} {item.name}</span>
            </a>
          ))}
        </div>
        {after ? (
          <a className="foot-step" href={`#${after.id}`} rel="next">
            <span>下一页</span><b>{after.name}</b><Arrow />
          </a>
        ) : <i />}
      </nav>
    </>
  );
}
