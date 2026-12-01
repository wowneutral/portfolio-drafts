// Draft 142, The card. A variation on draft 141 (The champion), itself copied from draft 50 (The poster; proximity type
// remixed from fancy by Daniel Petho, MIT). Re-staged: his whole record printed as an old fight card on newsprint.
import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import '@fontsource-variable/big-shoulders-display';
import '@fontsource-variable/newsreader';
import './card.css';
import { AWARDS, COURSES, DEBATE, DISLIKES, FAVOURITES, GITHUB, HONORS, LIKES, LINKS, NOW, PERSON, RESEARCH, STATS, WORK } from '@/content';
import { useVersion } from '@/lib/version';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { Row, useProximity } from './Prox';

const SLUG = 'card';
const DRAFT = 142;
const NAV = [
  ['about', 'About'], ['bouts', 'Debate'], ['research', 'Research'], ['work', 'Work'],
  ['today', 'Today'], ['github', 'GitHub'], ['foot', 'Contact'],
] as const;
// Height caps for fitted lines, in vh: [desktop, phone].
const CAP = { champ: [11.5, 6.2], line: [7.1, 5], win: [24, 12], title: [13, 8], work: [11, 8], venue: [18, 9] } as const;
// Lines of the bill that lead somewhere on this page, by position in HONORS.
const BILL_LINK: Record<number, string> = { 0: '#bouts', 1: '#bouts', 2: '#certificates', 9: '#research' };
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

/** Static bill type, fitted to the width of its box (capped in vh). From draft 50. */
function useFit(root: RefObject<HTMLElement | null>, deps: unknown[]) {
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    const fit = () => {
      const items = [...el.querySelectorAll<HTMLElement>('.cd-fit')];
      items.forEach((f) => { f.style.fontSize = '100px'; });
      const nat = items.map((f) => (f.firstElementChild as HTMLElement).getBoundingClientRect().width);
      items.forEach((f, i) => {
        const box = f.getBoundingClientRect().width;
        const cap = (+(f.dataset.cap ?? 30) / 100) * innerHeight;
        f.style.fontSize = Math.max(22, Math.min(cap, (box / Math.max(1, nat[i])) * 99)) + 'px';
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
  return <span className={'cd-fit ' + className} data-cap={cap}><span className="po-in">{children}</span></span>;
}

/** A bill line on a phone: split at the first comma so the longest lines stay above 22px. */
function cut(text: string, phone: boolean) {
  const at = text.indexOf(', ');
  return phone && at > 0 ? [text.slice(0, at + 1), text.slice(at + 2)] : [text];
}

/** The rule at the head of every part of the bill: its name, small, between hairlines. */
function Head({ id, title, children }: { id: string; title: string; children?: ReactNode }) {
  return (
    <header className="cd-head">
      <h2 id={id}>{title}</h2>
      {children}
    </header>
  );
}

/* ---------- 1. The first screen: the whole bill ---------- */
function Bill({ phone }: { phone: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useProximity(ref, [phone]);
  const c = phone ? 1 : 0;
  return (
    <header className="cd-hero" ref={ref}>
      <div className="cd-mast">
        <h1 className="cd-name">{PERSON.name}</h1>
        <p className="cd-line">{PERSON.line}</p>
      </div>
      <nav className="cd-nav" aria-label="Sections">
        {NAV.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
      </nav>
      <ol className="cd-bill" aria-label="The record">
        {HONORS.map((h, i) => {
          const rows = cut(h.what, phone).map((l, j) => (
            <Row key={l} text={l} className={i === 0 && j === 0 ? 'po-champ' : undefined} cap={i < 2 ? CAP.champ[c] : CAP.line[c]} justify={!phone} />
          ));
          const inner = <><span className="sr-only-x">{h.what}, {h.detail}</span><span className="cd-rows">{rows}</span></>;
          return (
            <li key={h.what} className={i < 2 ? 'cd-red' : undefined}>
              {BILL_LINK[i] ? <a className="cd-billrow" href={BILL_LINK[i]}>{inner}</a> : <span className="cd-billrow">{inner}</span>}
              <span className="cd-detail" aria-hidden="true">{h.detail}</span>
            </li>
          );
        })}
      </ol>
    </header>
  );
}

/* ---------- 2. About: the small print ---------- */
function About() {
  return (
    <section className="cd-sec cd-about" id="about" aria-labelledby="about-h">
      <Head id="about-h" title="The small print" />
      <p className="cd-short"><Fit cap={16}>{PERSON.short.join(' ')}</Fit></p>
      <div className="cd-print">
        {PERSON.about.map((p) => <p key={p.slice(0, 16)}>{p}</p>)}
        <p className="cd-aside">{PERSON.aside}</p>
      </div>
    </section>
  );
}

/* ---------- 3. Debate: the two main events, then the house he coaches ---------- */
function Bouts({ phone }: { phone: boolean }) {
  const t = DEBATE.team;
  return (
    <section className="cd-sec cd-bouts" id="bouts" aria-labelledby="bouts-h">
      <Head id="bouts-h" title="Main events"><p>Lincoln-Douglas, {DEBATE.wins[0].when}</p></Head>
      <div className="cd-wins">
        {DEBATE.wins.map((w) => (
          <article className="cd-win" key={w.where}>
            <h3 className="cd-wtitle"><Fit cap={CAP.win[phone ? 1 : 0]}>{w.title}</Fit></h3>
            <p className="cd-wevent">{w.event}</p>
            <p className="cd-wwhere">{w.where}</p>
          </article>
        ))}
      </div>
      <div className="cd-team" id="skeptical">
        <div className="cd-teamname">
          <p className="cd-role">{t.role}</p>
          <h3><a href={t.href}><Fit cap={phone ? 10 : 20}>{t.name}</Fit></a></h3>
        </div>
        <div className="cd-teamtext">
          <p className="cd-body">{t.line}</p>
          <p className="cd-body cd-rec">{t.record}</p>
          <a className="cd-go" href={t.href}>skeptical.pages.dev</a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. Record: the stats line and two certificates ---------- */
function Record() {
  return (
    <section className="cd-sec cd-record" id="certificates" aria-labelledby="rec-h">
      <Head id="rec-h" title="On the record">
        <p>{STATS.map((s) => `${s.to}${s.suffix} ${s.label}`).join(', ')}</p>
      </Head>
      <ul className="cd-certs">
        {AWARDS.map((a) => (
          <li key={a.site}>
            <a href={a.href}>
              <img src={src(a.img)} alt={`WD Awards certificate, ${a.site}`} width={720} height={1018} loading="lazy" decoding="async" />
              <span className="cd-certname">{a.site}</span>
              <span className="cd-certnote">{a.note}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- 5. Research ---------- */
function Research({ phone }: { phone: boolean }) {
  const [t1, t2] = paper.title.split(': ');
  return (
    <section className="cd-sec cd-research" id="research" aria-labelledby="re-h">
      <Head id="re-h" title="The paper"><p>{paper.status}, {paper.pages} pages</p></Head>
      <h3 className="cd-ptitle">
        <Fit cap={CAP.title[phone ? 1 : 0]}>{t1}:</Fit>
        <span className="cd-psub">{t2}</span>
      </h3>
      <div className="cd-pgrid">
        <p className="cd-abstract">{paper.abstract}</p>
        <div className="cd-pside">
          <h4 className="cd-label">Keywords</h4>
          <p className="cd-keys">{paper.keywords.join(', ')}</p>
          <h4 className="cd-label">Read it</h4>
          <ul className="cd-plinks">
            {paper.links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="cd-wess">
        <h3 className="cd-wesst">{wess.title}</h3>
        <p className="cd-body">{wess.abstract} <span className="cd-quiet">{wess.status}.</span></p>
      </div>
    </section>
  );
}

/* ---------- 6. Work: a two-column bill of inset cuts ---------- */
function Work({ phone }: { phone: boolean }) {
  return (
    <section className="cd-sec cd-work" id="work" aria-labelledby="work-h">
      <Head id="work-h" title="Also on the bill"><p>Eight things he built</p></Head>
      <ol className="cd-cuts">
        {WORK.map((w) => {
          const name = <Fit cap={CAP.work[phone ? 1 : 0]}>{w.name}</Fit>;
          return (
            <li className="cd-cut" key={w.slug}>
              <p className="cd-kind">{w.kind}</p>
              <h3 className="cd-cutname">{w.href ? <a href={w.href}>{name}</a> : name}</h3>
              <img src={src(w.img)} alt={`${w.name}, screenshot`} width={1200} height={660} loading="lazy" decoding="async" />
              <p className="cd-body">{w.line}</p>
              <p className="cd-stack">{w.stack}</p>
              {w.href ? <a className="cd-go" href={w.href}>Open {w.name}</a> : <p className="cd-quiet">No public link</p>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ---------- 7. Today, boxed, with GitHub as the late results ---------- */
function Today() {
  const { notes, loaded } = useNotes();
  const [open, setOpen] = useState<string | null>(null);
  const note = notes[0];
  return (
    <div className="cd-todaycol" id="today">
      <Head id="today-h" title="Notice"><p>The daily note</p></Head>
      <article className="cd-notice" aria-labelledby="today-h">
        {note ? (
          <>
            <p className="cd-ndate"><time dateTime={note.date}>{formatDate(note.date)}</time></p>
            <div className="cd-nbody">{note.body.map((b, i) => <p key={i}>{b}</p>)}</div>
          </>
        ) : (
          <>
            <p className="cd-ndate">{loaded ? 'Now' : 'Today'}</p>
            <div className="cd-nbody"><p>{loaded ? NOW.status : 'Opening the notebook.'}</p></div>
          </>
        )}
      </article>
      {notes.length > 1 && (
        <div className="cd-earlier">
          <h3 className="cd-label">Earlier notices</h3>
          <ul>
            {notes.slice(1).map((n) => {
              const on = open === n.date;
              return (
                <li key={n.date}>
                  <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : n.date)}>
                    <time dateTime={n.date}>{formatDate(n.date)}</time>
                    <span className="cd-quiet">{on ? 'Close' : 'Read'}</span>
                  </button>
                  {on && <div className="cd-opened">{n.body.map((b, i) => <p key={i}>{b}</p>)}</div>}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

function GitHub() {
  const gh = useGitHub();
  const commits = gh.activity.slice(0, 5);
  const live = commits.length > 0;
  return (
    <div className="cd-ghcol" id="github">
      <Head id="gh-h" title="Late results"><p>Live from GitHub</p></Head>
      {live && (
        <>
          <h3 className="cd-label">Latest commits{gh.commitsThisMonth ? `, ${gh.commitsThisMonth} this month` : ''}</h3>
          <ol className="cd-results">
            {commits.map((c) => (
              <li key={c.href}><a href={c.href}><span className="cd-rname">{c.message}</span><span className="cd-quiet">{c.repo}, {ago(c.at)}</span></a></li>
            ))}
          </ol>
        </>
      )}
      <h3 className="cd-label">Repositories</h3>
      <ol className="cd-results">
        {gh.repos.slice(0, live ? 5 : 8).map((r) => (
          <li key={r.name}>
            <a href={r.href}>
              <span className="cd-rname">{r.name}</span>
              <span className="cd-quiet">
                {r.description ?? 'No description yet.'}{r.language ? ` ${r.language}` : ''}{r.pushedAt ? `, pushed ${ago(r.pushedAt)}` : ''}{r.language ? '.' : ''}
              </span>
            </a>
          </li>
        ))}
      </ol>
      <a className="cd-go" href={GITHUB.href}>github.com/{GITHUB.user}</a>
    </div>
  );
}

/* ---------- 8. Now, and off the record ---------- */
function Now() {
  const cols: [string, readonly string[]][] = [['Likes', LIKES], ['Dislikes', DISLIKES], ['Favourites', FAVOURITES]];
  return (
    <section className="cd-sec cd-now" id="now" aria-labelledby="now-h">
      <Head id="now-h" title="Between bouts"><p>Now</p></Head>
      <div className="cd-nowgrid">
        <div>
          <h3 className="cd-label">{NOW.reading.title}</h3>
          <ul className="cd-shelves">{NOW.reading.shelves.map((s) => <li key={s}>{s}</li>)}</ul>
          <p className="cd-body">{NOW.reading.body}</p>
        </div>
        <div>
          <h3 className="cd-label">{NOW.club.title}</h3>
          <p className="cd-body">{NOW.club.body}</p>
          <p className="cd-status">{NOW.status}</p>
        </div>
      </div>
      <div className="cd-off">
        <h2 className="cd-label cd-offh">Off the record</h2>
        <div className="cd-offgrid">
          {cols.map(([t, items]) => (
            <div key={t}>
              <h3 className="cd-label">{t}</h3>
              <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
          <div>
            <h3 className="cd-label">Courses</h3>
            <ul>{COURSES.map((c) => <li key={c.title}>{c.provider}, {c.title}. {c.note}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 9. The foot of the bill: where the date and venue go ---------- */
function Foot({ phone }: { phone: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useProximity(ref, [phone]);
  return (
    <section className="cd-sec cd-foot" id="foot" ref={ref} aria-labelledby="next-h">
      <h2 id="next-h" className="cd-upnext">Up next</h2>
      <ol className="cd-venues">
        {DEBATE.next.map((n) => (
          <li key={n.where}>
            <span className="sr-only-x">{n.where}, {n.event}</span>
            <Row text={n.where} cap={CAP.venue[phone ? 1 : 0]} />
            <span className="cd-vevent" aria-hidden="true">{n.event}</span>
          </li>
        ))}
      </ol>
      <div className="cd-contact" id="contact">
        <h2 className="cd-label">Contact</h2>
        <ul className="cd-links">
          {LINKS.map((l) => (
            <li key={l.label}>
              <span className="cd-quiet">{l.label}</span>
              {l.href ? <a href={l.href}>{l.value}</a> : <span>{l.value}</span>}
            </li>
          ))}
        </ul>
      </div>
      <footer className="cd-colophon">
        <p>Draft {DRAFT} of the portfolio. Not the live site.</p>
        <p>Proximity type after fancy by Daniel Petho, MIT. Set in Big Shoulders Display and Newsreader.</p>
        <a href="#top">Back to the top of the bill</a>
      </footer>
    </section>
  );
}

export default function CardPage() {
  useVersion(SLUG);
  const root = useRef<HTMLDivElement>(null);
  const phone = usePhone();
  useFit(root, [phone]);
  return (
    <div className="v-card" ref={root} id="top">
      <a className="skip-x" href="#main">Skip to content</a>
      <Bill phone={phone} />
      <main id="main">
        <About />
        <Bouts phone={phone} />
        <Record />
        <Research phone={phone} />
        <Work phone={phone} />
        <section className="cd-sec cd-late" aria-label="Today and GitHub">
          <Today />
          <GitHub />
        </section>
        <Now />
        <Foot phone={phone} />
      </main>
    </div>
  );
}
