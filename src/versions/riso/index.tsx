// Draft 131, The riso. The print is Robin Payot's Codrops risograph grain shader (MIT), copied in grain.vert and grain.frag.
import { createContext, useContext, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import '@fontsource-variable/archivo/wght.css';
import '@fontsource-variable/newsreader/wght.css';
import '@fontsource-variable/newsreader/wght-italic.css';
import { AWARDS, CHAPTERS, COURSES, DEBATE, DISLIKES, FAVOURITES, GITHUB, HONORS, LIKES, LINKS, NOW, PERSON, RESEARCH, STATS, WORK } from '@/content';
import { useVersion } from '@/lib/version';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { still } from '@/lib/utils';
import Scene from './Scene';
import './riso.css';

const BASE = import.meta.env.BASE_URL;
const N = 131;

function hasWebGL() {
  // /riso?flat shows the page as it is without WebGL.
  if (typeof location !== 'undefined' && /[?&]flat\b/.test(location.search)) return false;
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

/** A place on the sheet that the press prints into. The label names what is printed there. */
const Printing = createContext(false);
function Plate({ id, label, turns, className = '', children }: { id: string; label: string; turns?: boolean; className?: string; children?: ReactNode }) {
  const print = useContext(Printing);
  if (!print) return <div className={`r-plate ${className}`}>{children}</div>;
  return (
    <div className={`r-plate ${className}${turns ? ' r-turns' : ''}`} data-plate={id} tabIndex={0} role="group" aria-label={`${label} Arrow keys move the light.${turns ? ' Drag it, or press Enter, to turn it.' : ''}`}>
      {children}
    </div>
  );
}

const host = (href: string) => href.replace(/^https?:\/\//, '').replace(/\/$/, '');

// Work is tipped in at varied sizes: columns out of twelve, a drop from the row's top, and a slight turn.
const TIPS: { span: number; start: number; drop: string; turn: number }[] = [
  { span: 5, start: 1, drop: '0', turn: -1.1 },
  { span: 6, start: 7, drop: '7rem', turn: 1.2 },
  { span: 7, start: 1, drop: '0', turn: 0.8 },
  { span: 4, start: 9, drop: '9rem', turn: -1.4 },
  { span: 4, start: 2, drop: '4rem', turn: 1.3 },
  { span: 6, start: 7, drop: '0', turn: -0.9 },
  { span: 5, start: 1, drop: '0', turn: -0.8 },
  { span: 6, start: 7, drop: '6rem', turn: 1 },
];
// The screenshots' own sizes, so the sheet does not move while they load.
const SIZE: Record<string, [number, number]> = { mitez: [1200, 660], skeptical: [1200, 660], lastseen: [1200, 670], lastsearch: [1200, 692], spread: [1200, 660], rogue: [1200, 662], jarvis: [1200, 852], drafts: [1200, 766] };

export default function Riso() {
  useVersion('riso');
  const root = useRef<HTMLDivElement>(null);
  const [webgl] = useState(hasWebGL);
  const print = webgl && !still;
  const gh = useGitHub();
  const { notes, loaded } = useNotes();
  const [latest, ...earlier] = notes;
  const paper = RESEARCH[0], prayer = RESEARCH[1];
  const commits = gh.live ? gh.activity.slice(0, 10) : [];
  // One letter per recent commit: the first letter of the repo it went to.
  const commitLetters = commits.map((c) => c.repo.charAt(0).toUpperCase()).filter((ch) => /[A-Z0-9]/.test(ch)).join('');
  const half = Math.ceil(gh.repos.length / 2);

  return (
    <Printing.Provider value={print}>
    <div className={`v-riso${print ? ' is-print' : ' is-flat'}`} ref={root}>
      <a className="skip-x" href="#main">Skip to the page</a>
      {print && <div className="r-press" aria-hidden="true"><Scene root={root} commits={commitLetters} /></div>}

      <header className="r-hero">
        <nav className="r-nav" aria-label="Sections">
          <a href="#about">About</a><a href="#debate">Debate</a><a href="#research">Research</a><a href="#work">Work</a><a href="#today">Today</a><a className="r-wide" href="#now">Now</a><a className="r-wide" href="#record">Record</a><a href="#contact">Contact</a>
        </nav>
        <Plate id="name" className="r-band" label="The print: Armaan Seth in thick blue letters, with a bust of Plato, an apple and an armillary sphere standing at the end of the second line.">
          <h1 className="r-name">{PERSON.first}<br />{PERSON.last}</h1>
        </Plate>
        <div className="r-under">
          <p className="r-line">{PERSON.line}</p>
          {print && <p className="r-hint">Move the light.</p>}
        </div>
      </header>

      <main id="main">
        {/* About, beside Plato */}
        <section id="about" className="r-sec r-split">
          <div className="r-copy">
            <h2>About</h2>
            {PERSON.about.map((p) => <p key={p.slice(0, 20)} className="r-lede">{p}</p>)}
            <p className="r-aside">{PERSON.aside}</p>
          </div>
          <div className="r-fig">
            <Plate id="plato" turns label="A small bust of Plato, printed in blue." />
            <p className="r-verdict"><span>On the list of dislikes</span>{DISLIKES[1]}</p>
          </div>
        </section>

        {/* Debate: the set piece */}
        <section id="debate" className="r-sec r-debate">
          <h2>{CHAPTERS[1].title}</h2>
          {DEBATE.wins.map((w) => (
            <div className="r-win" key={w.where}>
              <Plate id="champion" className="r-word" label="The word Champion in thick blue letters.">
                {!print && <span className="r-flatword">{w.title}</span>}
              </Plate>
              <h3>{w.event}</h3>
              <p>{w.where}, {w.when}</p>
            </div>
          ))}
          <div className="r-after">
            <div className="r-next">
              <h3>Up next</h3>
              {DEBATE.next.map((n) => <p key={n.where}><b>{n.where}</b>{n.event}</p>)}
            </div>
            <div className="r-team">
              <h3>{DEBATE.team.name}</h3>
              <p className="r-role">{DEBATE.team.role}</p>
              <p>{DEBATE.team.line}</p>
              <p>{DEBATE.team.record}</p>
              <a className="r-link" href={DEBATE.team.href}>{host(DEBATE.team.href)}</a>
            </div>
          </div>
        </section>

        {/* Research, beside the armillary */}
        <section id="research" className="r-sec r-split r-flip">
          <div className="r-fig">
            <Plate id="armillary" turns label="An armillary sphere, printed in blue." />
          </div>
          <div className="r-copy">
            <h2>{CHAPTERS[3].title}</h2>
            <article className="r-paper">
              <h3>{paper.title}</h3>
              <p className="r-meta">{paper.status}. {paper.pages} pages.</p>
              <p className="r-lede">{paper.abstract}</p>
              {paper.epigraph && (
                <blockquote>
                  <p>{paper.epigraph.text}</p>
                  <cite>{paper.epigraph.source}</cite>
                </blockquote>
              )}
              <div className="r-ladders">
                {(paper.ladders ?? []).map((l) => <p key={l.who}><b>{l.who}</b><span>{l.when}</span>{l.where}</p>)}
              </div>
              <p className="r-keys"><b>Keywords</b>{(paper.keywords ?? []).join(', ')}</p>
              <p className="r-links">{paper.links.map((l) => <a className="r-link" key={l.label} href={l.href}>{l.label}</a>)}</p>
            </article>
            <article className="r-prayer">
              <h3>{prayer.title}</h3>
              <p className="r-meta">{prayer.status}</p>
              <p>{prayer.abstract}</p>
            </article>
          </div>
        </section>

        {/* Work: printed matter, tipped in */}
        <section id="work" className="r-sec r-work">
          <div className="r-head">
            <h2>{CHAPTERS[4].title}</h2>
            <p className="r-lede">{CHAPTERS[4].body}</p>
          </div>
          <div className="r-tips">
            {WORK.map((w, i) => (
              <article className="r-tip" key={w.slug} style={{ '--span': TIPS[i].span, '--start': TIPS[i].start, '--drop': TIPS[i].drop, '--turn': TIPS[i].turn + 'deg' } as CSSProperties}>
                <img src={BASE + w.img} alt={`Screenshot of ${w.name}`} width={SIZE[w.slug][0]} height={SIZE[w.slug][1]} loading="lazy" />
                <div className="r-tiptext">
                  <p className="r-kind">{w.kind}</p>
                  <h3>{w.name}</h3>
                  <p>{w.line}</p>
                  <p className="r-stack">{w.stack}</p>
                  {w.href ? <a className="r-link" href={w.href} aria-label={`${w.name}: ${host(w.href)}`}>{host(w.href)}</a> : <p className="r-nolink">No public link</p>}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Today and GitHub, beside the apple */}
        <section id="today" className="r-sec r-split">
          <div className="r-copy">
            <h2>Today</h2>
            <div className="r-note" aria-live="polite">
              {latest ? (
                <>
                  <p className="r-date"><time dateTime={latest.date}>{formatDate(latest.date, { day: 'numeric', month: 'long' })}</time><span>{formatDate(latest.date, { weekday: 'long' })}, {formatDate(latest.date, { year: 'numeric' })}</span></p>
                  {latest.body.map((p) => <p key={p.slice(0, 24)} className="r-big">{p}</p>)}
                </>
              ) : (
                <p className="r-big">{loaded ? 'No note has been posted yet. This is where the daily one goes.' : 'Fetching the latest note.'}</p>
              )}
            </div>
            {earlier.length > 0 && (
              <details className="r-earlier">
                <summary>Earlier notes</summary>
                <ol>
                  {earlier.map((n) => (
                    <li key={n.date}><time dateTime={n.date}>{formatDate(n.date)}</time>{n.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</li>
                  ))}
                </ol>
              </details>
            )}

            <div id="github" className="r-run">
              <h2>Live from GitHub</h2>
              <p className="r-runline">
                {gh.live && gh.commitsThisMonth != null ? <><b>{gh.commitsThisMonth}</b> commits this month, read from GitHub as the page opened. </> : 'The repositories he pushes to. '}
                <a className="r-link" href={GITHUB.href}>{host(GITHUB.href)}</a>
              </p>
              {commits.length > 0 ? (
                <div className="r-sheet">
                  <div>
                    <h3>Recent commits</h3>
                    <ul>
                      {commits.slice(0, 6).map((c) => (
                        <li key={c.href}><a href={c.href}>{c.message}</a><span>{c.repo}, {ago(c.at)}</span></li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3>Repositories</h3>
                    <ul>
                      {gh.repos.slice(0, 6).map((r) => <li key={r.name}><a className="r-repo" href={r.href}>{r.name}</a><span>{[r.description, r.language].filter(Boolean).join(' ')}</span></li>)}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="r-sheet">
                  {[gh.repos.slice(0, half), gh.repos.slice(half)].map((col, i) => (
                    <ul key={i}>
                      {col.map((r) => <li key={r.name}><a className="r-repo" href={r.href}>{r.name}</a><span>{r.description}</span>{r.language && <em>{r.language}</em>}</li>)}
                    </ul>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="r-fig">
            <Plate id="apple" turns label={commitLetters ? 'An apple, printed in blue, with one small letter at its foot for each recent commit.' : 'An apple, printed in blue.'} />
            {print && commitLetters && <p className="r-cap">At its foot, one letter for each recent commit: the first letter of the repo it went to.</p>}
          </div>
        </section>

        {/* Now: the flyer, a solid field of the one ink */}
        <section id="now" className="r-now">
          <div className="r-flyer">
            <h2>{NOW.club.title}</h2>
            <p className="r-club">{NOW.club.body}</p>
            <div className="r-reading">
              <h3>{NOW.reading.title}</h3>
              <p>{NOW.reading.body}</p>
              <ul>{NOW.reading.shelves.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <p className="r-status">{NOW.status}</p>
          </div>
        </section>

        {/* Record */}
        <section id="record" className="r-sec r-record">
          <h2>Record</h2>
          <div className="r-bill">
            {HONORS.map((h, i) => <p key={h.what} className={i < 2 ? 'r-top' : ''}><b>{h.what}</b><span>{h.detail}</span></p>)}
          </div>
          <div className="r-certs">
            {AWARDS.map((a, i) => (
              <a key={a.site} className="r-cert" href={a.href} style={{ '--turn': (i ? 1.6 : -1.4) + 'deg' } as CSSProperties}>
                <img src={BASE + a.img} alt={`WD Awards certificate for ${a.site}`} width={720} height={1018} loading="lazy" />
                <span><b>{a.site}</b>{a.note}</span>
              </a>
            ))}
            <p className="r-stats">{STATS.map((s) => <span key={s.label}><b>{s.to}{s.suffix}</b>{s.label}</span>)}</p>
          </div>
        </section>

        {/* Off the record */}
        <section id="off" className="r-sec r-off">
          <h2>Off the record</h2>
          <div className="r-offgrid">
            <div className="r-likes"><h3>Likes</h3><ul>{LIKES.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className="r-hates"><h3>Dislikes</h3><ul>{DISLIKES.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className="r-favs"><h3>Favourites</h3><ul>{FAVOURITES.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className="r-courses"><h3>Courses</h3><ul>{COURSES.map((c) => <li key={c.title}><b>{c.provider}, {c.title}</b>{c.note}</li>)}</ul></div>
          </div>
        </section>

        {/* The close: the same print with the lamp set overhead, and Contact beneath */}
        <section id="contact" className="r-sec r-close">
          <Plate id="close" className="r-band" label="The print again, with the lamp set straight overhead: Armaan Seth in flat blue.">
            {!print && <p className="r-name" aria-hidden="true">{PERSON.first}<br />{PERSON.last}</p>}
          </Plate>
          <div className="r-contact">
            <h2>Contact</h2>
            <ul>
              {LINKS.map((l) => (
                <li key={l.label}><span>{l.label}</span>{l.href ? <a href={l.href}>{l.value}</a> : <b>{l.value}</b>}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="r-foot">
        <p>Draft {N} of the portfolio. Not the live site.</p>
        <p>Riso grain after Robin Payot's Codrops shader, MIT. Set in Archivo and Newsreader.</p>
        <p>Scans: "Plato / Platon" by rjordanb2026, CC BY 4.0. "Armillary sphere (1771)", Virtual Museums of Małopolska and the Jagiellonian University Museum, CC BY 4.0. Apple from Poly Haven, CC0.</p>
      </footer>
    </div>
    </Printing.Provider>
  );
}
