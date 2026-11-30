// Draft 141, The champion. Copied from draft 50 (The poster; proximity type remixed from fancy by Daniel Petho, MIT) and re-pointed:
// his two championships are the whole first screen, and every section below is its own poster with a different construction.
import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import '@fontsource-variable/archivo/wdth.css';
import './champion.css';
import { AWARDS, COURSES, DEBATE, DISLIKES, FAVOURITES, GITHUB, HONORS, LIKES, LINKS, NOW, PERSON, RESEARCH, STATS, WORK } from '@/content';
import { useVersion } from '@/lib/version';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { still } from '@/lib/utils';
import { Row, useProximity } from './Prox';

/* ---------- The one constants block: what a variation re-stages ---------- */
const SLUG = 'champion';
const DRAFT = 141;
const NAV = [
  ['about', 'About'], ['skeptical', 'Skeptical'], ['record', 'Record'], ['research', 'Research'],
  ['work', 'Work'], ['github', 'GitHub'], ['today', 'Today'], ['contact', 'Contact'],
] as const;
// Height caps for fitted lines, in vh: [desktop, phone]. A line fills its box unless the cap stops it first.
const CAP = {
  champ: [21, 13], lead: [37, 21], line: [13, 14],          // first screen: Champion, Novice or Open, the rest
  team: [46, 20], bill: [30, 12], sheet: [20, 16],          // Skeptical, the bill, the work sheets
  upnext: [21, 15], venue: [33, 17],                        // the closing poster
} as const;
// Lines of the bill that lead somewhere on this page, by position in HONORS (the WD Awards line, the Wessobrunn line).
const BILL_LINK: Record<number, string> = { 2: '#certificates', 9: '#research' };
const PHONE = '(max-width: 760px)';

const src = (p: string) => import.meta.env.BASE_URL + p;
const paper = RESEARCH[0] as (typeof RESEARCH)[0] & { keywords: string[] };
const wess = RESEARCH[1];

function usePhone() {
  const [m, set] = useState(() => typeof matchMedia !== 'undefined' && matchMedia(PHONE).matches);
  useLayoutEffect(() => {
    const mq = matchMedia(PHONE);
    const on = () => set(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return m;
}

/** On a phone a line is broken into words so each still runs wall to wall; short words pair up ("Blue Key"). */
function phoneLines(text: string) {
  const out: string[] = [];
  for (const w of text.split(/(?<=-)| /)) {
    const last = out[out.length - 1];
    if (last && !last.endsWith('-') && (last + ' ' + w).length <= 8) out[out.length - 1] = last + ' ' + w;
    else out.push(w);
  }
  return out;
}

/** Static poster type, fitted to the width of its box (capped in vh so it never towers). From draft 50. */
function useFit(root: RefObject<HTMLElement | null>, deps: unknown[]) {
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    const fit = () => {
      const items = [...el.querySelectorAll<HTMLElement>('.po-fit')];
      items.forEach((f) => { f.style.fontSize = '100px'; });
      const nat = items.map((f) => (f.firstElementChild as HTMLElement).getBoundingClientRect().width);
      items.forEach((f, i) => {
        const box = f.getBoundingClientRect().width;
        const cap = (+(f.dataset.cap ?? 30) / 100) * innerHeight;
        f.style.fontSize = Math.max(16, Math.min(cap, (box / Math.max(1, nat[i])) * 99)) + 'px';
      });
    };
    const run = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); };
    fit();
    document.fonts?.ready.then(run);
    const ro = new ResizeObserver(run);
    ro.observe(el);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

function Fit({ children, cap = 30, className = '' }: { children: ReactNode; cap?: number; className?: string }) {
  return <span className={'po-fit ' + className} data-cap={cap}><span className="po-in">{children}</span></span>;
}

/** The thin line across the head of every poster: what it is on the left, one fact on the right. */
function Top({ id, title, children }: { id: string; title: string; children?: ReactNode }) {
  return (
    <header className="po-top">
      <h2 id={id}>{title}</h2>
      {children}
    </header>
  );
}

/* ---------- 1. The first screen: two championships, nothing else ---------- */
function Hero({ phone }: { phone: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useProximity(ref, [phone]);
  const c = phone ? 1 : 0;
  return (
    <header className="po-hero" ref={ref}>
      <div className="po-strip">
        <h1 className="po-name">{PERSON.name}</h1>
        <p className="po-line">{PERSON.line}</p>
        <nav className="po-nav" aria-label="Sections">
          {NAV.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
        </nav>
      </div>
      <div className="po-wins">
        {DEBATE.wins.map((w, i) => {
          const [lead, ...rest] = w.event.split(' ');
          const lines = phone ? [...phoneLines(rest.join(' ')), ...phoneLines(w.where)] : [rest.join(' '), w.where];
          return (
            <p className="po-win" key={w.where}>
              <span className="sr-only-x">{`${w.title}, ${w.event}, ${w.where}, ${w.when}`}</span>
              <Row text={w.title} className="po-champ" cap={CAP.champ[c]} />
              <Row text={lead} className="po-lead" cap={CAP.lead[c]} />
              {lines.map((l) => <Row key={l} text={l} cap={CAP.line[c]} />)}
              <span className="po-year" aria-hidden="true">
                {i === 1 && !still && <span className="po-hint">{phone ? 'Touch the poster.' : 'Move across the poster.'}</span>}
                <span className="po-when">{w.when}</span>
              </span>
            </p>
          );
        })}
      </div>
    </header>
  );
}

/* ---------- 2. About: one justified block ---------- */
function About() {
  return (
    <section className="po-sec po-blue po-about" id="about" aria-labelledby="about-h">
      <Top id="about-h" title="About"><p>{PERSON.short.join(' ')}</p></Top>
      <div className="po-just">
        {PERSON.about.map((p) => <p key={p.slice(0, 16)}>{p}</p>)}
      </div>
      <p className="po-aside">{PERSON.aside}</p>
    </section>
  );
}

/* ---------- 3. Skeptical: the name once, at full width ---------- */
function Team({ phone }: { phone: boolean }) {
  const t = DEBATE.team;
  return (
    <section className="po-sec po-white po-team" id="skeptical" aria-labelledby="team-h">
      <header className="po-top"><p>{t.role}</p><p>Debate</p></header>
      <h2 id="team-h" className="po-teamname">
        <a href={t.href}><Fit cap={CAP.team[phone ? 1 : 0]}>{t.name}</Fit></a>
      </h2>
      <div className="po-teamfoot">
        <p className="po-teamrec">{t.record}</p>
        <div>
          <p className="po-body">{t.line}</p>
          <a className="po-go" href={t.href}>skeptical.pages.dev</a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. Record, the set piece: a bill of ten lines, each as wide as the sheet ---------- */
function Bill({ phone }: { phone: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useProximity(ref, [phone]);
  return (
    <section className="po-sec po-blue po-record" id="record" aria-labelledby="rec-h" ref={ref}>
      <Top id="rec-h" title="Record">
        <ul className="po-stats">{STATS.map((s) => <li key={s.label}>{s.to}{s.suffix} {s.label}</li>)}</ul>
      </Top>
      <ol className="po-bill">
        {HONORS.map((h, i) => {
          const cut = h.what.indexOf(', ') + 1;
          const lines = phone && cut > 0 ? [h.what.slice(0, cut), h.what.slice(cut + 1)] : [h.what];
          return (
            <li key={h.what} className={i < 2 ? 'po-gold' : undefined}>
              {BILL_LINK[i] ? (
                <a className="po-billrows" href={BILL_LINK[i]}>
                  <span className="sr-only-x">{h.what}</span>
                  {lines.map((l) => <Row key={l} text={l} cap={CAP.bill[phone ? 1 : 0]} />)}
                </a>
              ) : (
                <span className="po-billrows">
                  <span className="sr-only-x">{h.what}</span>
                  {lines.map((l) => <Row key={l} text={l} cap={CAP.bill[phone ? 1 : 0]} />)}
                </span>
              )}
              <span className="po-detail">{h.detail}</span>
            </li>
          );
        })}
      </ol>
      <ul className="po-certs" id="certificates">
        {AWARDS.map((a) => (
          <li key={a.site}>
            <a href={a.href}>
              <img src={src(a.img)} alt={`WD Awards certificate, ${a.site}`} width={720} height={1018} loading="lazy" decoding="async" />
              <span className="po-certtext">
                <span className="po-certname">{a.site}</span>
                <span className="po-certnote">{a.note}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- 5. Research: a journal cover, set on the centre line ---------- */
function Research() {
  const [t1, t2] = paper.title.split(': ');
  return (
    <section className="po-sec po-white po-research" id="research" aria-labelledby="re-h">
      <Top id="re-h" title="Research"><p>{paper.status}, {paper.pages} pages</p></Top>
      <h3 className="po-title">
        <Fit cap={22} className="po-t1">{t1}:</Fit>
        <span className="po-t2">{t2}</span>
      </h3>
      <p className="po-abstract">{paper.abstract}</p>
      <p className="po-keys"><span className="sr-only-x">Keywords: </span>{paper.keywords.join(' / ')}</p>
      <ul className="po-plinks">
        {paper.links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
      </ul>
      <div className="po-wess">
        <div>
          <h3 className="po-wtitle">{wess.title}</h3>
          <p className="po-wstatus">{wess.status}</p>
        </div>
        <p className="po-body">{wess.abstract}</p>
      </div>
    </section>
  );
}

/* ---------- 6. Work: eight sheets in a sideways run ---------- */
function Work({ phone }: { phone: boolean }) {
  const run = useRef<HTMLDivElement>(null);
  // The run can also be pulled sideways with a mouse; a pull never counts as a click on a sheet.
  const drag = useRef({ on: false, x: 0, left: 0, moved: false });
  const release = (e: { currentTarget: HTMLElement }) => { drag.current.on = false; e.currentTarget.classList.remove('po-dragging'); };
  const step = (dir: number) => {
    const el = run.current;
    const sheet = el?.querySelector<HTMLElement>('.po-sheet');
    if (!el || !sheet) return;
    el.scrollBy({ left: dir * (sheet.offsetWidth + 20), behavior: still ? 'auto' : 'smooth' });
  };
  return (
    <section className="po-sec po-blue po-work" id="work" aria-labelledby="work-h">
      <Top id="work-h" title="Work">
        <div className="po-runctl">
          <button type="button" onClick={() => step(-1)}>Back</button>
          <button type="button" onClick={() => step(1)}>Next of eight</button>
        </div>
      </Top>
      <div
        className="po-run" ref={run} role="region" aria-label="Eight projects, side by side" tabIndex={0}
        onPointerDown={(e) => { if (e.pointerType === 'mouse' && e.button === 0) drag.current = { on: true, x: e.clientX, left: e.currentTarget.scrollLeft, moved: false }; }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.on) return;
          const dx = e.clientX - d.x;
          if (!d.moved && Math.abs(dx) < 6) return;
          d.moved = true;
          e.currentTarget.classList.add('po-dragging');
          e.currentTarget.scrollLeft = d.left - dx;
        }}
        onPointerUp={release} onPointerLeave={release} onPointerCancel={release}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } }}
      >
        <ul>
          {WORK.map((w, i) => {
            const name = <Fit cap={CAP.sheet[phone ? 1 : 0]}>{w.name}</Fit>;
            return (
              <li className={`po-sheet po-s${i % 3}${i % 2 ? ' po-flip' : ''}`} key={w.slug}>
                <p className="po-kind">{w.kind}</p>
                <h3 className="po-sheetname">{w.href ? <a href={w.href}>{name}</a> : name}</h3>
                <img src={src(w.img)} alt={`${w.name}, screenshot`} width={1200} height={660} loading="lazy" decoding="async" />
                <p className="po-sheetline">{w.line}</p>
                <p className="po-stack">{w.stack}</p>
                {w.href ? <a className="po-go" href={w.href}>Open {w.name}</a> : <p className="po-nolink">No public link</p>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 7. Live from GitHub: bold lines set to the right edge ---------- */
function GitHub() {
  const gh = useGitHub();
  const commits = gh.activity.slice(0, 6);
  const live = commits.length > 0;
  return (
    <section className={'po-sec po-white po-gh' + (live ? ' po-live' : '')} id="github" aria-labelledby="gh-h">
      <Top id="gh-h" title="Live from GitHub">
        <a className="po-toplink" href={GITHUB.href}>github.com/{GITHUB.user}</a>
      </Top>
      <div className="po-ghgrid">
        {live && (
          <div className="po-commitcol">
            <h3 className="po-h3">
              Latest commits{gh.commitsThisMonth ? `, ${gh.commitsThisMonth} this month` : ''}
            </h3>
            <ol className="po-commits">
              {commits.map((c) => (
                <li key={c.href}>
                  <a href={c.href}>
                    <span className="po-msg">{c.message}</span>
                    <span className="po-meta">{c.repo}, {ago(c.at)}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        )}
        <div className="po-repocol">
          <h3 className="po-h3">Repositories</h3>
          <ol className="po-repos">
            {gh.repos.slice(0, live ? 6 : 8).map((r) => (
              <li key={r.name}>
                <a href={r.href}>
                  <span className="po-rname">{r.name}</span>
                  <span className="po-rdesc">
                    {r.description ?? 'No description yet.'}
                    {r.language ? ` ${r.language}` : ''}{r.pushedAt ? `, pushed ${ago(r.pushedAt)}` : ''}{r.language ? '.' : ''}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- 8. Today: the yellow poster, the date huge ---------- */
function Today() {
  const { notes, loaded } = useNotes();
  const [open, setOpen] = useState<string | null>(null);
  const note = notes[0];
  return (
    <section className="po-today" id="today" aria-labelledby="today-h">
      <div className="po-sec po-yel">
        <Top id="today-h" title="Today"><p>The daily note</p></Top>
        {note ? (
          <article className="po-note">
            <p className="po-day" aria-hidden="true">{formatDate(note.date, { day: 'numeric' })}</p>
            <div className="po-notecol">
              <p className="po-date">
                <time dateTime={note.date}>
                  <span className="sr-only-x">{formatDate(note.date)}</span>
                  <span aria-hidden="true">{formatDate(note.date, { weekday: 'long' })}</span>
                  <span aria-hidden="true">{formatDate(note.date, { month: 'long', year: 'numeric' })}</span>
                </time>
              </p>
              <div className="po-notebody">{note.body.map((b, i) => <p key={i}>{b}</p>)}</div>
            </div>
          </article>
        ) : (
          <article className="po-note po-nonote">
            <p className="po-day po-dayword" aria-hidden="true">{loaded ? 'Now' : 'Today'}</p>
            <div className="po-notecol">
              <div className="po-notebody"><p>{loaded ? NOW.status : 'Opening the notebook.'}</p></div>
            </div>
          </article>
        )}
      </div>
      {notes.length > 1 && (
        <div className="po-earlier">
          <h3 className="po-h3">Earlier</h3>
          <ul>
            {notes.slice(1).map((n) => {
              const on = open === n.date;
              return (
                <li key={n.date} className={on ? 'po-on' : undefined}>
                  <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : n.date)}>
                    <time dateTime={n.date}>{formatDate(n.date)}</time>
                    <span className="po-peek">{on ? 'Close' : 'Open'}</span>
                  </button>
                  {on && <div className="po-opened">{n.body.map((b, i) => <p key={i}>{b}</p>)}</div>}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}

/* ---------- 9. Now, and off the record as the small print ---------- */
function Now() {
  const cols: [string, readonly string[]][] = [['Likes', LIKES], ['Dislikes', DISLIKES], ['Favourites', FAVOURITES]];
  return (
    <section className="po-sec po-white po-now" id="now" aria-labelledby="now-h">
      <Top id="now-h" title="Now"><p>{NOW.reading.title}</p></Top>
      <div className="po-nowgrid">
        <div className="po-reading">
          <ul className="po-shelves">
            {NOW.reading.shelves.map((s) => <li key={s}><Fit cap={17}>{s}</Fit></li>)}
          </ul>
          <p className="po-body">{NOW.reading.body}</p>
        </div>
        <div className="po-nowside">
          <h3 className="po-club">{NOW.club.title}</h3>
          <p className="po-body">{NOW.club.body}</p>
          <p className="po-statusline">{NOW.status}</p>
        </div>
      </div>
      <div className="po-off" id="off">
        <h2 className="po-offh">Off the record</h2>
        <div className="po-offgrid">
          {cols.map(([t, items]) => (
            <div key={t}>
              <h3 className="po-h3">{t}</h3>
              <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
          <div>
            <h3 className="po-h3">Courses</h3>
            <ul>{COURSES.map((c) => <li key={c.title}><b>{c.provider}, {c.title}.</b> {c.note}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 10. The last poster: up next, and where to write ---------- */
function Next({ phone }: { phone: boolean }) {
  const c = phone ? 1 : 0;
  return (
    <section className="po-sec po-blue po-next" id="next" aria-labelledby="next-h">
      <h2 id="next-h" className="po-upnext"><Fit cap={CAP.upnext[c]}>Up next</Fit></h2>
      <ol className="po-venues">
        {DEBATE.next.map((n) => (
          <li key={n.where}>
            <span className="po-venuerows">
              {(phone ? phoneLines(n.where) : [n.where]).map((l) => <Fit key={l} cap={CAP.venue[c]}>{l}</Fit>)}
            </span>
            <span className="po-event">{n.event}</span>
          </li>
        ))}
      </ol>
      <div className="po-contact" id="contact">
        <h2 className="po-contacth">Contact</h2>
        <ul className="po-links">
          {LINKS.map((l) => (
            <li key={l.label}>
              <span className="po-label">{l.label}</span>
              {l.href ? <a href={l.href}>{l.value}</a> : <span className="po-plain">{l.value}</span>}
            </li>
          ))}
        </ul>
      </div>
      <footer className="po-foot">
        <p>Draft {DRAFT} of the portfolio. Not the live site.</p>
        <p>Proximity type after fancy by Daniel Petho, MIT. Set in Archivo.</p>
        <a href="#top">Back to the poster</a>
      </footer>
    </section>
  );
}

export default function ChampionPage() {
  useVersion(SLUG);
  const root = useRef<HTMLDivElement>(null);
  const phone = usePhone();
  useFit(root, [phone]);
  return (
    <div className="v-champion" ref={root} id="top">
      <a className="skip-x" href="#main">Skip to content</a>
      <Hero phone={phone} />
      <main id="main">
        <About />
        <Team phone={phone} />
        <Bill phone={phone} />
        <Research />
        <Work phone={phone} />
        <GitHub />
        <Today />
        <Now />
        <Next phone={phone} />
      </main>
    </div>
  );
}
