// Draft 116: the lanyards. Master of the badge family. Started from draft 80 (src/versions/badge,
// React Bits Lanyard, MIT + Commons Clause): the badges are that scene untouched; the page below
// the first screen is rebuilt as a wall of punched cards, one layout per section.
import { useEffect, useRef, useState } from 'react';
import '@fontsource/anton/400.css';
import '@fontsource-variable/hanken-grotesk';
import './lanyards.css';
import {
  PERSON, DEBATE, RESEARCH, WORK, HONORS, AWARDS, NOW, LIKES, DISLIKES, FAVOURITES, COURSES, LINKS, GITHUB, CHAPTERS,
} from '@/content';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { isPhone, still } from '@/lib/utils';
import { useVersion } from '@/lib/version';
import Badge, { type Print } from './Badge';
import { coachBack, coachFront, competitorBack, competitorFront, nextBack } from './faces';

// ---------- The scene, in one place. A variation changes this block and the CSS variables. ----------
const SCENE = {
  strapA: '#141312', // competitor strap
  strapB: '#c8321e', // coach strap
  // size: card height as a share of its canvas; strap: how low it hangs (0 to 1)
  hero: { size: 0.69, strap: 0.25 },
  big: { size: 0.54, strap: 0.2 },
  low: { size: 0.5, strap: 0.72 },
  phone: { size: 0.58, strap: 0.42 },
  phoneLow: { size: 0.44, strap: 0.72 },
  flipDebate: 1200, // ms after the debate rack arrives before the competitor turns over
  flipEnd: 1500, // ms after the last rack arrives before the coach turns to Up next
};

const BASE = import.meta.env.BASE_URL;
const paper = RESEARCH[0] as (typeof RESEARCH)[0] & { keywords: string[]; epigraph: { text: string; source: string }; pages: number };
const wess = RESEARCH[1];
const debate = CHAPTERS.find((c) => c.id === 'debate')!;

const COMPETITOR: Print = {
  kicker: 'Debater', first: PERSON.first, last: PERSON.last, role: 'Competitor', sub: 'Lincoln-Douglas',
  back: { head: 'Lincoln-Douglas, 2026', lines: DEBATE.wins.map((w) => ({ big: w.title, strong: w.event, text: `${w.where}, ${w.when}` })) },
};
const COACH: Print = {
  kicker: 'Skeptical', first: PERSON.first, last: PERSON.last, role: 'Coach', sub: `${DEBATE.team.name}, ${DEBATE.team.role.toLowerCase()}`,
  back: { head: DEBATE.team.role, lines: [{ big: DEBATE.team.name, text: DEBATE.team.record }] },
};
const COACH_NEXT: Print = {
  ...COACH,
  back: { head: DEBATE.team.name, lines: [{ big: 'Up next' }, ...DEBATE.next.map((n) => ({ strong: n.where, text: n.event }))] },
};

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

/** A section heading printed on a punched tag. It hangs crooked until it arrives, then settles once. */
function Hung({ id, children }: { id: string; children: React.ReactNode }) {
  const [ref, on] = useArrived<HTMLHeadingElement>('0px 0px -12% 0px');
  return <h2 ref={ref} id={id} className={`tag${on ? ' is-hung' : ''}`}>{children}</h2>;
}

const Ext = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
  <a className={className ?? 'ln'} href={href} rel={href.startsWith('http') ? 'noopener' : undefined}>{children}</a>
);

type RackProps = { flat: boolean; ready: boolean; phone: boolean; kind: 'hero' | 'big' | 'low'; flipFirst?: number; flipSecond?: number; second?: Print; secondBack?: typeof coachBack; label: string; middle?: React.ReactNode; intro?: boolean };

function Rack({ flat, ready, phone, kind, flipFirst, flipSecond, second = COACH, secondBack = coachBack, label, middle, intro = true }: RackProps) {
  const { size, strap } = phone ? (kind === 'low' ? SCENE.phoneLow : SCENE.phone) : SCENE[kind];
  const show = flat || ready;
  return (
    <div className={`rack rack-${kind}${flat ? ' rack-flat' : ''}`} role={middle ? undefined : 'group'} aria-label={middle ? undefined : label}>
      <div className="slot slot-a">{show && <Badge print={COMPETITOR} front={competitorFront} back={competitorBack} strap={SCENE.strapA} flat={flat} size={size} strapLength={strap} side={-1} autoFlip={flipFirst} intro={intro} />}</div>
      {middle}
      <div className="slot slot-b">{show && <Badge print={second} front={coachFront} back={secondBack} strap={SCENE.strapB} flat={flat} size={size} strapLength={strap} side={1} autoFlip={flipSecond} intro={intro} />}</div>
    </div>
  );
}

/** Work: eight cards pinned along one rail that scrolls sideways. */
function Rail() {
  const rail = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const on = () => {
      const max = el.scrollWidth - el.clientWidth;
      setAt(max > 4 ? Math.round((el.scrollLeft / max) * (WORK.length - 1)) : 0);
    };
    el.addEventListener('scroll', on, { passive: true });
    return () => el.removeEventListener('scroll', on);
  }, []);
  const step = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.querySelector<HTMLElement>('.pin');
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 44), behavior: still ? 'auto' : 'smooth' });
  };
  return (
    <section className="work" id="work" aria-labelledby="work-h">
      <div className="work-head">
        <Hung id="work-h">Work</Hung>
        <div className="rail-ctl">
          <button type="button" className="rail-key" onClick={() => step(-1)} disabled={at === 0}>Back</button>
          <p className="rail-at" aria-live="polite">{at + 1} of {WORK.length}</p>
          <button type="button" className="rail-key" onClick={() => step(1)} disabled={at === WORK.length - 1}>Next</button>
        </div>
      </div>
      <ul className="rail" ref={rail} tabIndex={0} aria-label="Projects, scroll sideways">
        {WORK.map((w, i) => (
          <li className={`card pin pin-${i}`} key={w.slug}>
            <img src={BASE + w.img} alt={`${w.name}, screenshot`} loading="lazy" width={1200} height={750} />
            <p className="cap pin-kind">{w.kind}</p>
            <h3 className="h3 pin-name">{w.name}</h3>
            <p className="pin-line">{w.line}</p>
            <p className="pin-stack">{w.stack}</p>
            {w.href ? <Ext href={w.href} className="ln pin-link">Visit {w.name}</Ext> : <p className="pin-stack pin-nolink">No public link</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Today: the day's schedule card, with the earlier notes stacked behind it. */
function Today() {
  const { notes, loaded } = useNotes();
  const [open, setOpen] = useState(false);
  const latest = notes[0];
  const rest = notes.slice(1);
  return (
    <section className="sec today" id="today" aria-labelledby="today-h">
      <div className="today-wall">
        <div className="today-side">
          <Hung id="today-h">Today</Hung>
          {rest.length > 0 && (
            <button type="button" className="fan-key" aria-expanded={open} aria-controls="earlier" onClick={() => setOpen(!open)}>
              {open ? 'Put the earlier notes back' : `Earlier notes: ${rest.length}`}
            </button>
          )}
        </div>
        <div className={`today-stack${open ? ' is-open' : ''}`}>
          {rest.slice(0, 2).map((n, i) => <span className={`under under-${i}`} aria-hidden="true" key={n.date} />)}
          <article className={`card two-holes note-card${latest ? '' : ' is-empty'}`} aria-live="polite">
            {latest ? (
              <>
                <time className="note-date" dateTime={latest.date}>
                  <span className="note-wd">{formatDate(latest.date, { weekday: 'long' })}</span>
                  <span className="note-day">{formatDate(latest.date, { day: 'numeric' })}</span>
                  <span className="note-my">{formatDate(latest.date, { month: 'long', year: 'numeric' })}</span>
                </time>
                <div className="note-text">{latest.body.map((p, i) => <p className="note-body" key={i}>{p}</p>)}</div>
              </>
            ) : (
              <>
                <p className="note-date"><span className="note-wd">{loaded ? 'No note yet' : 'The latest note'}</span></p>
                <div className="note-text"><p className="note-body note-wait">{loaded ? 'Nothing posted yet. Check back tomorrow.' : 'Loading today’s note.'}</p></div>
              </>
            )}
          </article>
        </div>
      </div>
      {rest.length > 0 && (
        <ul className="fan" id="earlier" hidden={!open}>
          {rest.map((n, i) => (
            <li className={`card fan-card fan-${i % 4}`} key={n.date}>
              <p className="fan-date"><time dateTime={n.date}>{formatDate(n.date)}</time></p>
              {n.body.map((p, j) => <p className="fan-body" key={j}>{p}</p>)}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** Live from GitHub: a results sheet in columns. Without the network it is the repo list, finished. */
function GitHubSheet() {
  const gh = useGitHub();
  const repos = gh.repos.length ? gh.repos : GITHUB.repos;
  const commits = gh.activity.slice(0, 6);
  return (
    <section className="sec gh" id="github" aria-labelledby="gh-h">
      <Hung id="gh-h">Live from GitHub</Hung>
      <article className={`card two-holes sheet${commits.length ? ' has-commits' : ''}`}>
        <p className="sheet-sub">
          {gh.live && gh.commitsThisMonth != null ? `${gh.commitsThisMonth} commits this month, ` : 'What he is building, '}
          <Ext href={GITHUB.href}>github.com/{GITHUB.user}</Ext>
        </p>
        <div className="sheet-cols">
          {commits.length > 0 && (
            <div className="sheet-col">
              <h3 className="sheet-cap">Recent commits</h3>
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
          <div className="sheet-col">
            <h3 className="sheet-cap">Repositories</h3>
            <ol className="rows repo-rows">
              {repos.slice(0, 6).map((r) => (
                <li className="row" key={r.name}>
                  <a className="row-main row-repo" href={r.href} rel="noopener">{r.name}</a>
                  <span className="row-meta">{r.description}</span>
                  {r.language && <span className="row-lang">{r.language}</span>}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </article>
    </section>
  );
}

export default function LanyardsPage() {
  useVersion('lanyards');
  const [phone, setPhone] = useState(isPhone);
  const [webgl] = useState(hasWebGL);
  const flat = still || !webgl;
  const [ready, setReady] = useState(false);
  const [debRef, debOn] = useArrived<HTMLDivElement>();
  const [endRef, endOn] = useArrived<HTMLDivElement>('0px 0px -15% 0px');

  useEffect(() => {
    const on = () => setPhone(isPhone());
    window.addEventListener('resize', on);
    let live = true;
    Promise.all([
      document.fonts.load('400 100px Anton'),
      document.fonts.load('600 60px "Hanken Grotesk Variable"'),
      document.fonts.load('500 60px "Hanken Grotesk Variable"'),
    ]).catch(() => null).then(() => document.fonts.ready).then(() => { if (live) setReady(true); });
    return () => { live = false; window.removeEventListener('resize', on); };
  }, []);

  return (
    <div className="v-lanyards">
      <a className="skip-x" href="#main">Skip to content</a>
      <main id="main">
        <header className="hero">
          <Rack kind="hero" flat={flat} ready={ready} phone={phone} label="Two badges: Competitor and Coach" />
          <div className="hero-copy">
            <h1 className="name">{PERSON.first} {PERSON.last}<span className="stop">.</span></h1>
            <div className="hero-side">
              <p className="lede">{PERSON.line}</p>
              <p className="hint">{flat ? 'Front and back, side by side.' : 'Grab a badge. Flip it over.'}</p>
              <nav aria-label="Sections" className="toc">
                <a href="#debate">Debate</a><a href="#research">Research</a><a href="#work">Work</a><a href="#today">Today</a><a href="#github">GitHub</a><a href="#contact">Contact</a>
              </nav>
            </div>
          </div>
        </header>

        <section className="sec about" id="about" aria-labelledby="about-h">
          <Hung id="about-h">About</Hung>
          <article className="card about-card">
            {PERSON.about.map((p, i) => <p className="body" key={i}>{p}</p>)}
          </article>
          <p className="card slip about-aside">{PERSON.aside}</p>
        </section>

        <section className="debate" id="debate" aria-labelledby="debate-h">
          <div className="deb-rack" ref={debRef}>
            <Rack kind="big" flat={flat} ready={ready && debOn} phone={phone} intro={false} flipFirst={SCENE.flipDebate} label="The badges again"
              middle={
                <div className="deb-mid">
                  <Hung id="debate-h">{debate.title}</Hung>
                  <p className="deb-body">{debate.body}</p>
                </div>
              }
            />
          </div>
          <article className="card two-holes posting" aria-label="Results">
            <ol className="wins">
              {DEBATE.wins.map((w) => (
                <li className="win" key={w.where}>
                  <p className="win-t">{w.title}</p>
                  <p className="win-e">{w.event}</p>
                  <p className="win-w">{w.where}, {w.when}</p>
                </li>
              ))}
            </ol>
          </article>
          <div className="deb-row">
            <article className="card team">
              <h3 className="team-name">{DEBATE.team.name}</h3>
              <p className="body">{DEBATE.team.line}</p>
              <p className="body">{DEBATE.team.record}</p>
              <div className="team-foot">
                <p className="team-role">{DEBATE.team.role}</p>
                <Ext href={DEBATE.team.href} className="ln team-ln">skeptical.pages.dev</Ext>
              </div>
            </article>
            <article className="card slip upnext">
              <h3 className="h3">Up next</h3>
              <ul>
                {DEBATE.next.map((n) => <li key={n.where}><span className="next-w">{n.where}</span><span className="next-e">{n.event}</span></li>)}
              </ul>
            </article>
          </div>
        </section>

        <section className="sec research" id="research" aria-labelledby="research-h">
          <div className="res-side">
            <Hung id="research-h">Research</Hung>
            <blockquote className="epi">
              <p>{paper.epigraph.text}</p>
              <footer>{paper.epigraph.source}</footer>
            </blockquote>
            <article className="card slip wess">
              <p className="cap">{wess.status}</p>
              <h3 className="h3">{wess.title}</h3>
              <p className="wess-body">{wess.abstract}</p>
            </article>
          </div>
          <article className="card two-holes paper">
            <p className="cap">{paper.status}, {paper.pages} pages</p>
            <h3 className="paper-title">{paper.title}</h3>
            <p className="paper-abs">{paper.abstract}</p>
            <h4 className="cap paper-cap">Keywords</h4>
            <p className="keys">{paper.keywords.join(' / ')}</p>
            <h4 className="cap paper-cap">Take one</h4>
            <ul className="tabs">
              {paper.links.map((l) => <li key={l.label}><a href={l.href} rel="noopener">{l.label}</a></li>)}
            </ul>
          </article>
        </section>

        <Rail />

        <Today />

        <GitHubSheet />

        <section className="sec now" id="now" aria-labelledby="now-h">
          <Hung id="now-h">Now</Hung>
          <p className="status">{NOW.status}</p>
          <article className="card now-read">
            <h3 className="h3">{NOW.reading.title}</h3>
            <p className="body">{NOW.reading.body}</p>
            <ul className="shelf">{NOW.reading.shelves.map((s) => <li key={s}>{s}</li>)}</ul>
          </article>
          <article className="card slip now-club">
            <h3 className="h3">{NOW.club.title}</h3>
            <p className="body">{NOW.club.body}</p>
          </article>
        </section>

        <section className="sec record" id="record" aria-labelledby="record-h">
          <div className="rec-post">
            <Hung id="record-h">Record</Hung>
            <article className="card two-holes honors">
              <ol className="champs">
                {HONORS.slice(0, 2).map((h) => (
                  <li key={h.what}><span className="champ-what">{h.what}</span><span className="champ-where">{h.detail}</span></li>
                ))}
              </ol>
              <ol className="rest">
                {HONORS.slice(2).map((h) => (
                  <li key={h.what}><span className="rest-what">{h.what}</span><span className="rest-where">{h.detail}</span></li>
                ))}
              </ol>
            </article>
          </div>
          <ul className="certs">
            {AWARDS.map((a, i) => (
              <li className={`card cert cert-${i}`} key={a.site}>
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
          <Hung id="off-h">Off the record</Hung>
          <div className="off-row">
            {([['Likes', LIKES, 'off-likes'], ['Dislikes', DISLIKES, 'off-dis'], ['Favourites', FAVOURITES, 'off-fav']] as const).map(([t, list, c]) => (
              <article className={`card off-card ${c}`} key={t}>
                <h3 className="h3">{t}</h3>
                <ul className="plain">{list.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
            <article className="card off-card off-courses">
              <h3 className="h3">Courses</h3>
              <ul className="plain">{COURSES.map((c) => <li key={c.title}><strong>{c.provider}, {c.title}</strong> {c.note}</li>)}</ul>
            </article>
          </div>
        </section>

        <section className="end" id="contact" aria-labelledby="contact-h">
          <div className="end-col">
            <Hung id="contact-h">Contact</Hung>
            <ul className="links">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <span className="cap">{l.label}</span>
                  {l.href ? <Ext href={l.href} className="ln big-ln">{l.value}</Ext> : <span className="big-ln">{l.value}</span>}
                </li>
              ))}
            </ul>
          </div>
          <div className="end-rack" ref={endRef}>
            <Rack kind="low" flat={flat} ready={ready && endOn} phone={phone} intro={false} flipSecond={SCENE.flipEnd} second={COACH_NEXT} secondBack={nextBack} label="The badges, coach turned to up next" />
          </div>
        </section>
      </main>
      <footer className="foot">
        <p>Draft 116 of the portfolio. Not the live site.</p>
        <p>Lanyard after React Bits, MIT + Commons Clause. Type: Anton and Hanken Grotesk.</p>
      </footer>
    </div>
  );
}
