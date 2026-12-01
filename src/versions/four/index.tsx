// Draft 117: the four. Variation 1 of the lanyards (draft 116), on draft 80's badge
// (React Bits Lanyard, MIT + Commons Clause). Four of the base's badges hang in a row on a black wall,
// one per role in his line. The row is the navigation; each chapter keeps its badge pinned as its heading;
// at the end all four hang back in a row, turned to the ways to reach him.
import { useEffect, useRef, useState } from 'react';
import '@fontsource-variable/big-shoulders-display';
import '@fontsource-variable/instrument-sans';
import './four.css';
import {
  PERSON, DEBATE, RESEARCH, WORK, HONORS, AWARDS, NOW, LIKES, DISLIKES, FAVOURITES, COURSES, LINKS, GITHUB, CHAPTERS, STATS,
} from '@/content';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { scrollToId } from '@/lib/scroll';
import { isPhone, still } from '@/lib/utils';
import { useVersion } from '@/lib/version';
import Badge, { FlatFace, type Print } from './Badge';
import { backOf, frontOf } from './faces';

// ---------- The scene in one place ----------
const STRAP = '#1b1b1a'; // black straps on the black wall, read by their sheen
const YELLOW = '#f0c419'; // the one yellow strap: the debater, the headline this month
const BASE = import.meta.env.BASE_URL;
const paper = RESEARCH[0] as (typeof RESEARCH)[0] & { keywords: string[]; epigraph: { text: string; source: string }; pages: number };
const wess = RESEARCH[1];
const ch = (id: string) => CHAPTERS.find((c) => c.id === id)!;
const link = (label: string) => LINKS.find((l) => l.label === label)!;
const mitezWork = WORK.find((w) => w.slug === 'mitez')!;

type Role = { id: string; print: Print; end: Print; strap: string; len: number; side: 1 | -1 };

const contact = (p: Omit<Print, 'back'>, label: string): Print => {
  const l = link(label);
  return { ...p, back: { head: 'Reach him', lines: [{ big: l.label }, { strong: l.value }] } };
};

const FOUNDER_P = { kicker: ch('mitez').label, first: PERSON.first, last: PERSON.last, role: 'Founder', sub: 'MITEZ, free mentorship' };
const COACH_P = { kicker: DEBATE.team.name, first: PERSON.first, last: PERSON.last, role: 'Head coach', sub: `${DEBATE.team.name}, Lincoln-Douglas` };
const DEBATER_P = { kicker: 'Debate', first: PERSON.first, last: PERSON.last, role: 'Debater', sub: 'Lincoln-Douglas' };
const RESEARCH_P = { kicker: ch('research').label, first: PERSON.first, last: PERSON.last, role: 'Researcher', sub: 'Open access, with a DOI' };

const ROLES: Role[] = [
  {
    id: 'founder', strap: STRAP, len: 0.2, side: -1,
    print: { ...FOUNDER_P, back: { head: 'MITEZ', lines: STATS.slice(0, 2).map((s) => ({ big: `${s.to}${s.suffix}`, text: s.label })) } },
    end: contact(FOUNDER_P, 'Email'),
  },
  {
    id: 'coach', strap: STRAP, len: 0.28, side: 1,
    print: { ...COACH_P, back: { head: DEBATE.team.role, lines: [{ big: DEBATE.team.name, text: DEBATE.team.record }] } },
    end: contact(COACH_P, 'Debate team'),
  },
  {
    id: 'debate', strap: YELLOW, len: 0.24, side: -1,
    print: { ...DEBATER_P, back: { head: 'Lincoln-Douglas, 2026', lines: DEBATE.wins.map((w) => ({ big: w.title, strong: w.event, text: `${w.where}, ${w.when}` })) } },
    end: contact(DEBATER_P, 'Discord'),
  },
  {
    id: 'research', strap: STRAP, len: 0.32, side: 1,
    print: { ...RESEARCH_P, back: { head: paper.status, lines: [{ big: ch('research').title, text: 'Wittgenstein, Mauthner and the skeptic’s critique of language.' }] } },
    end: contact(RESEARCH_P, 'Research'),
  },
];

// Each badge of the opening row gets its own push, so the four settle at different moments.
const KICKS: [number, number][] = [[150, -1.6], [520, 1.2], [300, -2], [760, 1.5]];

const painters = ROLES.map((r) => ({ front: frontOf(r.print), back: backOf(r.print), endBack: backOf(r.end) }));

function hasWebGL() {
  if (new URLSearchParams(location.search).has('flat')) return false;
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

/** True once the element has come near the viewport (never goes back). */
function useArrived<T extends Element>(margin = '0px 0px -25% 0px') {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || on) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [on, margin]);
  return [ref, on] as const;
}

const Ext = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
  <a className={className ?? 'ln'} href={href} rel={href.startsWith('http') ? 'noopener' : undefined}>{children}</a>
);

const go = (id: string) => window.setTimeout(() => scrollToId(id), still ? 0 : 380);

/** The opening row: four badges, each a way into its chapter. */
function Row({ flat, ready, phone }: { flat: boolean; ready: boolean; phone: boolean }) {
  return (
    <nav className={`row4${flat ? ' row4-flat' : ''}`} aria-label="Four roles, four chapters">
      {ROLES.map((r, i) => (
        <div className={`row4-slot row4-${i}`} key={r.id}>
          {flat ? (
            <a className="row4-flat-a" href={`#${r.id}`}><FlatFace print={r.print} /><span className="sr-only-x">{r.print.role}</span></a>
          ) : (
            ready && (
              <Badge print={r.print} front={painters[i].front} back={painters[i].back} strap={r.strap} flat={false}
                size={phone ? 0.62 : 0.56} strapLength={phone ? 0.3 : r.len} side={r.side} intro={false} kick={KICKS[i]}
                onGo={() => go(r.id)} goLabel={`${r.print.role}: go to the chapter`} />
            )
          )}
          <a className="row4-role" href={`#${r.id}`} onClick={(e) => { e.preventDefault(); go(r.id); }}>{r.print.role}</a>
        </div>
      ))}
    </nav>
  );
}

/** One role chapter: the badge pinned in the left gutter as the heading, the copy beside it. */
function Chapter({ i, flat, ready, phone, flip, children }: { i: number; flat: boolean; ready: boolean; phone: boolean; flip?: number; children: React.ReactNode }) {
  const r = ROLES[i];
  const [ref, on] = useArrived<HTMLDivElement>('0px 0px -20% 0px');
  return (
    <section className={`chap chap-${r.id}`} id={r.id} aria-labelledby={`${r.id}-h`}>
      <div className="chap-pin" ref={ref}>
        <div className="chap-hang">
          {(flat || (ready && on)) && (
            <Badge print={r.print} front={painters[i].front} back={painters[i].back} strap={r.strap} flat={flat}
              size={phone ? 0.7 : 0.62} strapLength={phone ? 0.18 : 0.18} side={r.side} intro={false} autoFlip={flip} />
          )}
        </div>
        <h2 className="chap-h" id={`${r.id}-h`}>{r.print.role}</h2>
      </div>
      <div className="chap-body">{children}</div>
    </section>
  );
}

/** Work: eight tall crops in a filmstrip. The one in focus widens and shows its card. */
function Film() {
  const [at, setAt] = useState(0);
  return (
    <section className="sec work" id="work" aria-labelledby="work-h">
      <div className="work-head">
        <h2 className="big-h" id="work-h">Work</h2>
        <p className="work-note">Developer is the fifth role, with no badge. {ch('builds').body}</p>
      </div>
      <ul className="film" data-allow-overflow="">
        {WORK.map((w, i) => (
          <li className={`frame${i === at ? ' is-on' : ''}`} key={w.slug} onMouseEnter={() => setAt(i)}>
            <button type="button" className="frame-key" aria-label={`Show ${w.name}`} aria-pressed={i === at} onClick={() => setAt(i)} onFocus={() => setAt(i)}>
              <img src={BASE + w.img} alt={`${w.name}, screenshot`} loading="lazy" width={1200} height={750} />
            </button>
            <div className="frame-text">
              <p className="frame-kind">{w.kind}</p>
              <h3 className="frame-name">{w.name}</h3>
              <p className="frame-line">{w.line}</p>
              <p className="frame-stack">{w.stack}</p>
              {w.href ? <Ext href={w.href} className="ln">Visit {w.name}</Ext> : <p className="frame-stack">No public link</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Today: the day's note on one white card the width of the row, earlier ones behind it. */
function Today() {
  const { notes, loaded } = useNotes();
  const [open, setOpen] = useState(false);
  const latest = notes[0];
  const rest = notes.slice(1);
  return (
    <section className="sec today" id="today" aria-labelledby="today-h">
      <div className="today-top">
        <h2 className="big-h" id="today-h">Today</h2>
        {rest.length > 0 && (
          <button type="button" className="fan-key" aria-expanded={open} aria-controls="earlier" onClick={() => setOpen(!open)}>
            {open ? 'Put the earlier notes back' : `Earlier notes: ${rest.length}`}
          </button>
        )}
      </div>
      <div className="today-stack">
        {rest.slice(0, 2).map((n, i) => <span className={`under under-${i}`} aria-hidden="true" key={n.date} />)}
        <article className={`card note-card${latest ? '' : ' is-empty'}`} aria-live="polite">
          {latest ? (
            <>
              <time className="note-date" dateTime={latest.date}>
                <span className="note-day">{formatDate(latest.date, { day: 'numeric' })}</span>
                <span className="note-my">{formatDate(latest.date, { weekday: 'long' })}<br />{formatDate(latest.date, { month: 'long', year: 'numeric' })}</span>
              </time>
              <div className="note-text">{latest.body.map((p, i) => <p className="note-body" key={i}>{p}</p>)}</div>
            </>
          ) : (
            <>
              <p className="note-date"><span className="note-my">{loaded ? 'No note yet' : 'The latest note'}</span></p>
              <div className="note-text"><p className="note-body">{loaded ? 'Nothing posted yet. Check back tomorrow.' : 'Loading today’s note.'}</p></div>
            </>
          )}
        </article>
      </div>
      {rest.length > 0 && (
        <ul className="fan" id="earlier" hidden={!open}>
          {rest.map((n) => (
            <li className="card fan-card" key={n.date}>
              <p className="fan-date"><time dateTime={n.date}>{formatDate(n.date)}</time></p>
              {n.body.map((p, j) => <p className="fan-body" key={j}>{p}</p>)}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** Live from GitHub: the repos he builds in, and recent commits when GitHub answers. */
function GitHubSheet() {
  const gh = useGitHub();
  const repos = gh.repos.length ? gh.repos : GITHUB.repos;
  const commits = gh.activity.slice(0, 6);
  return (
    <section className="sec gh" id="github" aria-labelledby="gh-h">
      <div className="gh-side">
        <h2 className="mid-h" id="gh-h">Live from GitHub</h2>
        <p className="gh-sub">
          {gh.live && gh.commitsThisMonth != null ? `${gh.commitsThisMonth} commits this month at ` : 'What he is building, at '}
          <Ext href={GITHUB.href}>github.com/{GITHUB.user}</Ext>
        </p>
      </div>
      <div className={`gh-cols${commits.length ? ' has-commits' : ''}`}>
        {commits.length > 0 && (
          <div>
            <h3 className="gh-cap">Recent commits</h3>
            <ol className="rows">
              {commits.map((a, i) => (
                <li className="row" key={i}>
                  <a className="row-main" href={a.href} rel="noopener">{a.message}</a>
                  <span className="row-meta">{a.repo}, {ago(a.at)}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
        <div>
          <h3 className="gh-cap">Repositories</h3>
          <ol className="rows repo-rows">
            {repos.slice(0, 6).map((r) => (
              <li className="row" key={r.name}>
                <a className="row-main row-repo" href={r.href} rel="noopener">{r.name}</a>
                <span className="row-meta">{r.description}{r.language ? `. ${r.language}` : ''}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** The ending: all four hang back in a row, turned to the ways to reach him. */
function EndRow({ flat, ready, phone }: { flat: boolean; ready: boolean; phone: boolean }) {
  const [ref, on] = useArrived<HTMLDivElement>('0px 0px -15% 0px');
  return (
    <div className={`end-row${flat ? ' end-row-flat' : ''}`} ref={ref} role="group" aria-label="The four badges, turned to the ways to reach him">
      {ROLES.map((r, i) => (
        <div className="end-slot" key={r.id}>
          {flat ? <FlatFace print={r.end} back /> : (ready && on && (
            <Badge print={r.end} front={painters[i].front} back={painters[i].endBack} strap={r.strap} flat={false}
              size={phone ? 0.62 : 0.6} strapLength={phone ? 0.3 : r.len} side={r.side} intro={false} autoFlip={900 + i * 260} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function FourPage() {
  useVersion('four');
  const [phone, setPhone] = useState(isPhone);
  const [webgl] = useState(hasWebGL);
  const flat = still || !webgl;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const on = () => setPhone(isPhone());
    window.addEventListener('resize', on);
    let live = true;
    Promise.all([
      document.fonts.load('800 100px "Big Shoulders Display Variable"'),
      document.fonts.load('600 60px "Instrument Sans Variable"'),
      document.fonts.load('500 60px "Instrument Sans Variable"'),
    ]).catch(() => null).then(() => document.fonts.ready).then(() => { if (live) setReady(true); });
    return () => { live = false; window.removeEventListener('resize', on); };
  }, []);

  const wins = DEBATE.wins;

  return (
    <div className="v-four">
      <a className="skip-x" href="#main">Skip to content</a>
      <main id="main">
        <header className="hero">
          <Row flat={flat} ready={ready} phone={phone} />
          <div className="hero-copy">
            <h1 className="name">{PERSON.first} {PERSON.last}</h1>
            <div className="hero-side">
              <p className="lede">{PERSON.line}</p>
              <p className="hint">{flat ? 'Pick a role to go to its chapter.' : 'Pick the badge you came for.'}</p>
            </div>
          </div>
        </header>

        <section className="sec about" id="about" aria-labelledby="about-h">
          <h2 className="mid-h about-h" id="about-h">About</h2>
          <div className="about-text">{PERSON.about.map((p, i) => <p className="body about-p" key={i}>{p}</p>)}</div>
          <p className="about-aside">{PERSON.aside}</p>
        </section>

        <Chapter i={0} flat={flat} ready={ready} phone={phone}>
          <h3 className="lead-h">{ch('mitez').title}</h3>
          <p className="body lead-p">{ch('mitez').body}</p>
          <ul className="stats">
            {STATS.map((s) => <li key={s.label}><span className="stat-n">{s.to}{s.suffix}</span><span className="stat-l">{s.label}</span></li>)}
          </ul>
          <figure className="shot">
            <img src={BASE + mitezWork.img} alt="MITEZ, screenshot of the site" loading="lazy" width={1200} height={750} />
            <figcaption><Ext href={mitezWork.href!} className="ln">mitez.org</Ext></figcaption>
          </figure>
        </Chapter>

        <Chapter i={1} flat={flat} ready={ready} phone={phone}>
          <h3 className="lead-h">{DEBATE.team.name}</h3>
          <p className="team-role">{DEBATE.team.role}</p>
          <p className="body lead-p">{DEBATE.team.line}</p>
          <p className="record-line">{DEBATE.team.record}</p>
          <p className="body">{ch('coach').body}</p>
          <p className="go-line"><Ext href={DEBATE.team.href} className="ln">skeptical.pages.dev</Ext></p>
        </Chapter>

        <Chapter i={2} flat={flat} ready={ready} phone={phone} flip={1400}>
          <p className="body lead-p">{ch('debate').body}</p>
          <ol className="wins">
            {wins.map((w) => (
              <li className="win" key={w.where}>
                <p className="win-t">{w.title}</p>
                <p className="win-e">{w.event}</p>
                <p className="win-w">{w.where}, {w.when}</p>
              </li>
            ))}
          </ol>
          <div className="upnext">
            <h3 className="up-h">Up next</h3>
            <ul>
              {DEBATE.next.map((n) => <li key={n.where}><span className="next-w">{n.where}</span><span className="next-e">{n.event}</span></li>)}
            </ul>
          </div>
        </Chapter>

        <Chapter i={3} flat={flat} ready={ready} phone={phone}>
          <p className="paper-status">{paper.status}, {paper.pages} pages</p>
          <h3 className="paper-title">{paper.title}</h3>
          <blockquote className="epi">
            <p>{paper.epigraph.text}</p>
            <footer>{paper.epigraph.source}</footer>
          </blockquote>
          <p className="body">{paper.abstract}</p>
          <h4 className="small-h">Keywords</h4>
          <p className="keys">{paper.keywords.join(', ')}</p>
          <ul className="tabs">
            {paper.links.map((l) => <li key={l.label}><a href={l.href} rel="noopener">{l.label}</a></li>)}
          </ul>
          <div className="wess">
            <p className="paper-status">{wess.status}</p>
            <h4 className="wess-h">{wess.title}</h4>
            <p className="body">{wess.abstract}</p>
          </div>
        </Chapter>

        <Film />

        <GitHubSheet />

        <Today />

        <section className="sec now" id="now" aria-labelledby="now-h">
          <h2 className="mid-h" id="now-h">Now</h2>
          <p className="status">{NOW.status}</p>
          <div className="now-two">
            <div>
              <h3 className="lead-h small">{NOW.reading.title}</h3>
              <p className="body">{NOW.reading.body}</p>
              <ul className="shelf">{NOW.reading.shelves.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div>
              <h3 className="lead-h small">{NOW.club.title}</h3>
              <p className="body">{NOW.club.body}</p>
            </div>
          </div>
        </section>

        <section className="sec record" id="record" aria-labelledby="record-h">
          <div className="rec-side">
            <h2 className="mid-h" id="record-h">Record</h2>
            <ol className="honors">
              {HONORS.map((h, i) => (
                <li key={h.what} className={i < 2 ? 'h-top' : undefined}><span className="h-what">{h.what}</span><span className="h-where">{h.detail}</span></li>
              ))}
            </ol>
          </div>
          <ul className="certs">
            {AWARDS.map((a) => (
              <li className="cert" key={a.site}>
                <a href={a.href} rel="noopener" className="cert-a">
                  <img src={BASE + a.img} alt={`Certificate: ${a.site}`} loading="lazy" width={600} height={850} />
                  <span className="cert-site">{a.site}</span>
                  <span className="cert-note">{a.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="sec off" id="off" aria-labelledby="off-h">
          <h2 className="mid-h" id="off-h">Off the record</h2>
          <div className="off-row">
            {([['Likes', LIKES], ['Dislikes', DISLIKES], ['Favourites', FAVOURITES]] as const).map(([t, list]) => (
              <div className="off-col" key={t}>
                <h3 className="small-h">{t}</h3>
                <ul className="plain">{list.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
            <div className="off-col">
              <h3 className="small-h">Courses</h3>
              <ul className="plain">{COURSES.map((c) => <li key={c.title}><strong>{c.provider}, {c.title}.</strong> {c.note}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="end" id="contact" aria-labelledby="contact-h">
          <EndRow flat={flat} ready={ready} phone={phone} />
          <div className="end-copy">
            <h2 className="big-h" id="contact-h">Contact</h2>
            <ul className="links">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <span className="link-l">{l.label}</span>
                  {l.href ? <Ext href={l.href} className="ln big-ln">{l.value}</Ext> : <span className="big-ln">{l.value}</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <footer className="foot">
        <p>Draft 117 of the portfolio. Not the live site.</p>
        <p>Lanyard after React Bits, MIT + Commons Clause. Type: Big Shoulders Display and Instrument Sans.</p>
      </footer>
    </div>
  );
}
