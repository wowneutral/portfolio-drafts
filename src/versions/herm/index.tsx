// Draft 121: the herm. Rebuilt from draft 63 (The bust), itself remixed from pmndrs/examples "the-three-graces" (MIT).
// A marble herm of Plato on a carved pedestal in a black gallery turns away: a little from the pointer, and further with every wall of Armaan's work, until at Contact he faces the wall.
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import '@fontsource-variable/bodoni-moda/opsz.css';
import '@fontsource-variable/bodoni-moda/opsz-italic.css';
import '@fontsource-variable/hanken-grotesk/wght.css';
import './herm.css';
import { PERSON, DEBATE, RESEARCH, WORK, HONORS, AWARDS, NOW, LIKES, DISLIKES, FAVOURITES, COURSES, LINKS, GITHUB } from '@/content';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { still } from '@/lib/utils';
import { useVersion } from '@/lib/version';
import { BAND, PLAN, SCENE, stage } from './stage';

const Scene = lazy(() => import('./Scene'));
const BASE = import.meta.env.BASE_URL;
const host = (h: string) => h.replace(/^https?:\/\//, '').replace(/^mailto:/, '').replace(/\/$/, '');
// The screenshots keep their own proportions on the wall (pixel heights at 1200 wide).
const TALL: Record<string, number> = { mitez: 660, skeptical: 660, lastseen: 670, lastsearch: 692, spread: 660, rogue: 662, jarvis: 852, drafts: 766 };
const TAG = DISLIKES.find((d) => d.startsWith('Plato')) ?? DISLIKES[1];

const A = ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) => (
  <a className={className} href={href} rel={href.startsWith('http') ? 'noopener' : undefined}>{children}</a>
);

function hasWebGL() {
  // /herm?flat shows the page as it is without WebGL.
  if (new URLSearchParams(location.search).has('flat')) return false;
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

const INDEX = [
  ['about', 'About'], ['debate', 'Debate'], ['research', 'Research'], ['work', 'Work'],
  ['today', 'Today'], ['github', 'GitHub'], ['record', 'Record'], ['contact', 'Contact'],
] as const;

export default function Herm() {
  // In the band layout a section link lands its heading just under the band, not behind it.
  const [anchorOffset] = useState(() => (window.matchMedia(BAND).matches ? -Math.round(window.innerHeight * 0.42 - 56) : 0));
  useVersion('herm', { anchorOffset });
  const root = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLElement>(null);
  const tag = useRef<HTMLParagraphElement>(null);
  const [webgl] = useState(hasWebGL);
  const flat = still || !webgl;
  const [lit, setLit] = useState(false);
  const [paused, setPaused] = useState(false);
  const { notes, loaded } = useNotes();
  const gh = useGitHub();

  // Where each wall starts, so the scene knows how far he has turned.
  useEffect(() => {
    const el = root.current; if (!el || flat) return;
    const measure = () => {
      const vh = window.innerHeight, sy = window.scrollY;
      const keys = Object.entries(PLAN).map(([id, k]) => {
        const s = el.querySelector<HTMLElement>(`#${id}`);
        const top = s ? s.getBoundingClientRect().top + sy : 0;
        return { ...k, y: id === 'top' ? 0 : Math.max(0, top - vh * 0.55) };
      });
      const max = document.documentElement.scrollHeight - vh;
      keys[keys.length - 1].y = Math.min(keys[keys.length - 1].y, max - 2);
      keys.sort((a, b) => a.y - b.y);
      stage.keys = keys;
    };
    measure();
    const ro = new ResizeObserver(measure); ro.observe(el);
    window.addEventListener('resize', measure);
    document.fonts.ready.then(measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [flat]);

  // The pointer, measured against the room: 0,0 is the statue, x is -1 at the room's left edge and 1 at its right.
  useEffect(() => {
    if (flat) return;
    const move = (e: PointerEvent) => {
      const r = room.current?.getBoundingClientRect(); if (!r) return;
      stage.px = Math.max(-1.6, Math.min(1.6, ((e.clientX - r.left) / r.width) * 2 - 1));
      stage.py = Math.max(-1, Math.min(1, -(((e.clientY - r.top) / r.height) * 2 - 1)));
    };
    const down = (e: PointerEvent) => {
      move(e);
      const r = room.current?.getBoundingClientRect();
      if (r && e.clientX > r.left && e.clientY < r.bottom) stage.kick = SCENE.press;
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    stage.onLoad = () => setLit(true);
    if (stage.loaded) setLit(true);
    // Nothing is rendered while the room is off screen or the tab is hidden.
    const io = new IntersectionObserver(([e]) => setPaused(!e.isIntersecting));
    if (room.current) io.observe(room.current);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', down); stage.onLoad = null; io.disconnect(); };
  }, [flat]);

  const [latest, ...earlier] = notes;
  const paper = RESEARCH[0] as (typeof RESEARCH)[0] & Required<Pick<(typeof RESEARCH)[0], 'epigraph' | 'keywords' | 'ladders' | 'pages'>>, wess = RESEARCH[1];

  // The acquisitions list: every repo is a heading, with its recent commits under it when GitHub answers.
  const shelf = gh.repos.slice(0, 6).map((r) => ({ ...r, commits: gh.activity.filter((a) => a.repo === r.name).slice(0, 3) }));
  const loose = gh.activity.filter((a) => !shelf.some((r) => r.name === a.repo)).slice(0, 4);

  return (
    <div className={`v-herm${flat ? ' is-flat' : ''}${lit ? ' is-lit' : ''}`} ref={root}>
      <a className="skip-x" href="#main">Skip to content</a>

      <aside className="room" ref={room} aria-label="Plato, on his pedestal">
        {flat ? (
          <div className="still" aria-hidden="true"><img src={`${BASE}herm/still.png`} alt="" width={634} height={900} /></div>
        ) : (
          <div className="live" aria-hidden="true"><Suspense fallback={null}><Scene tag={tag} paused={paused} /></Suspense></div>
        )}
        <p className="tag room-tag" ref={tag}>{TAG}.</p>
      </aside>

      <main id="main" className="col">
        <header className="wall hero" id="top">
          <p className="tag flow-tag">{TAG}.</p>
          <h1 className="name">Armaan<br />Seth</h1>
          <p className="line">{PERSON.line}</p>
          <nav className="index" aria-label="Sections">
            <ul>{INDEX.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
          </nav>
        </header>

        <section className="wall about" id="about" aria-labelledby="h-about">
          <h2 id="h-about" className="h">About</h2>
          <p className="intro">{PERSON.about[0]}</p>
          <div className="aside-row">
            <p className="body">{PERSON.about[1]}</p>
            <p className="body soft">{PERSON.aside}</p>
          </div>
        </section>

        <section className="wall debate" id="debate" aria-labelledby="h-debate">
          <h2 id="h-debate" className="h">Debate</h2>
          <ol className="panels">
            {DEBATE.wins.map((w) => (
              <li key={w.where} className="panel">
                <p className="panel-title">
                  <span className="champ">{w.title}</span>
                  {/* The division on its own line, Lincoln-Douglas unbroken under it. */}
                  <span className="event">{w.event.split(' ')[0]}<br />{w.event.split(' ').slice(1).join(' ')}</span>
                </p>
                <p className="where">{w.where}, {w.when}</p>
              </li>
            ))}
          </ol>
          <div className="team">
            <div className="team-head">
              <h3 className="tname">{DEBATE.team.name}</h3>
              <p className="cap">{DEBATE.team.role}</p>
            </div>
            <div className="team-text">
              <p className="body">{DEBATE.team.line}</p>
              <p className="body soft">{DEBATE.team.record}</p>
              <p><A className="go" href={DEBATE.team.href}>{host(DEBATE.team.href)}</A></p>
            </div>
          </div>
          <div className="next">
            <h3 className="cap">Up next</h3>
            <ul>{DEBATE.next.map((n) => <li key={n.where}><span className="nw">{n.where}</span><span className="soft">{n.event}</span></li>)}</ul>
          </div>
        </section>

        <section className="wall research" id="research" aria-labelledby="h-research">
          <h2 id="h-research" className="h">Research</h2>
          <h3 className="ptitle">{paper.title}</h3>
          <blockquote className="epi">
            <p>{paper.epigraph.text}</p>
            <footer>{paper.epigraph.source}</footer>
          </blockquote>
          <div className="walltext">
            <div className="data">
              <p>{paper.status}</p>
              <p>{paper.pages} pages</p>
              <p>DOI {paper.doi}</p>
              <ul className="keys" aria-label="Keywords">{paper.keywords.map((k) => <li key={k}>{k}</li>)}</ul>
            </div>
            <p className="abstract">{paper.abstract}</p>
          </div>
          <div className="ladders">
            <h4 className="cap">The three ladders</h4>
            <ol>
              {paper.ladders.map((l) => (
                <li key={l.who}><span className="who">{l.who}</span><span className="soft">{l.when}. {l.where}</span></li>
              ))}
            </ol>
          </div>
          <ul className="plinks" aria-label="Where the paper lives">{paper.links.map((l) => <li key={l.label}><A href={l.href}>{l.label}</A></li>)}</ul>
          <div className="wess" id="wessobrunn">
            <div>
              <h3 className="tname">{wess.short}</h3>
              <p className="cap">Translation and commentary. {wess.status}</p>
            </div>
            <p className="body">{wess.abstract}</p>
          </div>
        </section>

        <section className="wall work" id="work" aria-labelledby="h-work">
          <h2 id="h-work" className="h">Work</h2>
          <ol className="hang">
            {WORK.map((w) => (
              <li key={w.slug}>
                <figure>
                  {w.href ? (
                    <a className="print" href={w.href} rel="noopener" tabIndex={-1} aria-hidden="true">
                      <img src={BASE + w.img} alt="" width={1200} height={TALL[w.slug]} loading="lazy" />
                    </a>
                  ) : (
                    <span className="print"><img src={BASE + w.img} alt="" width={1200} height={TALL[w.slug]} loading="lazy" /></span>
                  )}
                  <figcaption>
                    <div className="label-head">
                      <h3 className="wname">{w.name}</h3>
                      <p className="cap">{w.kind}</p>
                    </div>
                    <div className="label-text">
                      <p className="body">{w.line}</p>
                      <p className="stack soft">{w.stack}</p>
                      {w.href && <p><A className="go" href={w.href}>{host(w.href)}</A></p>}
                    </div>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </section>

        <section className="wall today" id="today" aria-labelledby="h-today">
          <h2 id="h-today" className="h">Today</h2>
          {!loaded ? (
            <p className="note-date soft">Hanging today's notice</p>
          ) : latest ? (
            <article className="notice">
              <p className="note-date"><time dateTime={latest.date}>{formatDate(latest.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</time></p>
              {latest.body.map((p, i) => <p key={i} className="note-body">{p}</p>)}
            </article>
          ) : (
            <article className="notice">
              <p className="note-date soft">No notice up yet</p>
              <p className="note-body">{NOW.status}</p>
            </article>
          )}
          {earlier.length > 0 && (
            <div className="earlier">
              <h3 className="cap">Earlier notices</h3>
              <ol>
                {earlier.map((n) => (
                  <li key={n.date}>
                    <details>
                      <summary><time dateTime={n.date}>{formatDate(n.date)}</time></summary>
                      {n.body.map((p, i) => <p key={i} className="body">{p}</p>)}
                    </details>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>

        <section className="wall github" id="github" aria-labelledby="h-gh">
          <h2 id="h-gh" className="h">Live from GitHub</h2>
          <p className="cap">{gh.live ? 'Recent acquisitions, as of this visit' : 'The standing collection'}</p>
          <ol className="register" aria-label="Repositories">
            {shelf.map((r) => (
              <li key={r.name}>
                <h3 className="rname"><A href={r.href}>{r.name}</A></h3>
                <div className="entry">
                  {r.description && <p className="body">{r.description}</p>}
                  <p className="soft">{[r.language, r.pushedAt ? `pushed ${ago(r.pushedAt)}` : null].filter(Boolean).join(', ')}</p>
                  {r.commits.length > 0 && (
                    <ul className="commits" aria-label={`Recent commits to ${r.name}`}>
                      {r.commits.map((c, i) => <li key={i}><A href={c.href}>{c.message || 'Commit'}</A> <span className="soft">{ago(c.at)}</span></li>)}
                    </ul>
                  )}
                </div>
              </li>
            ))}
            {loose.length > 0 && (
              <li>
                <h3 className="rname">Elsewhere</h3>
                <div className="entry">
                  <ul className="commits" aria-label="Recent commits to other repositories">
                    {loose.map((c, i) => <li key={i}><A href={c.href}>{c.message || 'Commit'}</A> <span className="soft">{c.repo}, {ago(c.at)}</span></li>)}
                  </ul>
                </div>
              </li>
            )}
          </ol>
          <p><A className="go" href={GITHUB.href}>{host(GITHUB.href)}</A></p>
        </section>

        <section className="wall now" id="now" aria-labelledby="h-now">
          <h2 id="h-now" className="h">Now</h2>
          <p className="nowline">{NOW.status}</p>
          <div className="pair">
            <div>
              <h3 className="tname">{NOW.reading.title}</h3>
              <p className="body">{NOW.reading.body}</p>
              <ul className="shelves" aria-label="Shelves">{NOW.reading.shelves.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div>
              <h3 className="tname">{NOW.club.title}</h3>
              <p className="body">{NOW.club.body}</p>
            </div>
          </div>
        </section>

        <section className="wall record" id="record" aria-labelledby="h-record">
          <h2 id="h-record" className="h">Record</h2>
          <div className="record-wall">
            <ul className="certs">
              {AWARDS.map((a) => (
                <li key={a.site}>
                  <A href={a.href}>
                    <img src={BASE + a.img} alt={`Certificate: ${a.site}, ${a.note}`} width={720} height={1018} loading="lazy" />
                    <span className="cert-name">{a.site}</span>
                    <span className="soft">{a.note}</span>
                  </A>
                </li>
              ))}
            </ul>
            <ol className="honors">
              {HONORS.map((h) => <li key={h.what}><span className="what">{h.what}</span><span className="soft">{h.detail}</span></li>)}
            </ol>
          </div>
        </section>

        <section className="wall off" id="off" aria-labelledby="h-off">
          <h2 id="h-off" className="h">Off the record</h2>
          <div className="lists">
            <div><h3 className="cap">Likes</h3><ul>{LIKES.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h3 className="cap">Dislikes</h3><ul>{DISLIKES.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h3 className="cap">Favourites</h3><ul>{FAVOURITES.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h3 className="cap">Courses</h3><ul>{COURSES.map((c) => <li key={c.title}>{c.provider} {c.title}<span className="soft">. {c.note}</span></li>)}</ul></div>
          </div>
        </section>

        <section className="wall contact" id="contact" aria-labelledby="h-contact">
          <h2 id="h-contact" className="h">Contact</h2>
          <ul className="links">
            {LINKS.map((l) => (
              <li key={l.label}>
                <span className="cap">{l.label}</span>
                {l.href ? <A href={l.href}>{l.value}</A> : <span className="plain">{l.value}</span>}
              </li>
            ))}
          </ul>
          <p className="close">{PERSON.short.join(' ')}</p>
        </section>

        <footer className="foot">
          <p>Draft 121 of the portfolio. Not the live site.</p>
          <p className="soft">Plato, scan by Three D Scans (Oliver Laric), mesh by Keijiro Takahashi. Pedestal, scan by Three D Scans, mesh by Keijiro Takahashi. Light: Poly Haven, CC0. Staging after pmndrs, The Three Graces (MIT). Type: Bodoni Moda and Hanken Grotesk.</p>
        </footer>
      </main>
    </div>
  );
}
