// Draft 132, The stipple. The plate is Robin Payot's Codrops risograph grain shader (MIT), copied in grain.vert and grain.frag,
// set in black on white paper so one apple scan reads like an engraving in a book.
import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
import '@fontsource-variable/eb-garamond/wght.css';
import '@fontsource-variable/eb-garamond/wght-italic.css';
import '@fontsource-variable/instrument-sans/wght.css';
import { AWARDS, CHAPTERS, COURSES, DEBATE, DISLIKES, FAVOURITES, GITHUB, HONORS, LIKES, LINKS, NOW, PERSON, RESEARCH, STATS, WORK } from '@/content';
import { useVersion } from '@/lib/version';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { still } from '@/lib/utils';
import Scene from './Scene';
import './stipple.css';

const BASE = import.meta.env.BASE_URL;
const N = 132;
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV'];

function hasWebGL() {
  // /stipple?flat shows the page as it is without WebGL.
  if (typeof location !== 'undefined' && /[?&]flat\b/.test(location.search)) return false;
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

/** A place on the page where the apple is printed. */
const Printing = createContext(false);
function Plate({ id, label, className = '', children }: { id: string; label: string; className?: string; children?: ReactNode }) {
  const print = useContext(Printing);
  if (!print) return <div className={`s-plate ${className}`}>{children}</div>;
  return (
    <div className={`s-plate s-turns ${className}`} data-plate={id} tabIndex={0} role="group" aria-label={`${label} Arrow keys move the light. Drag it, or press Enter, to turn it.`}>
      {children}
    </div>
  );
}

const host = (href: string) => href.replace(/^https?:\/\//, '').replace(/\/$/, '');

export default function Stipple() {
  useVersion('stipple');
  const root = useRef<HTMLDivElement>(null);
  const [webgl] = useState(hasWebGL);
  const print = webgl && !still;
  const gh = useGitHub();
  const { notes } = useNotes();
  const [latest, ...earlier] = notes;
  const paper = RESEARCH[0], prayer = RESEARCH[1];
  const commits = gh.live ? gh.activity.slice(0, 6) : [];

  return (
    <Printing.Provider value={print}>
    <div className={`v-stipple${print ? ' is-print' : ' is-flat'}`} ref={root}>
      <a className="skip-x" href="#main">Skip to the page</a>
      {print && <div className="s-lamp" aria-hidden="true"><Scene root={root} /></div>}

      <header className="s-open">
        <nav className="s-nav" aria-label="Sections">
          <a href="#about">About</a><a href="#debate">Debate</a><a href="#research">Research</a><a href="#work">Work</a><a className="s-wide" href="#notes">Notes</a><a className="s-wide" href="#record">Record</a><a href="#contact">Contact</a>
        </nav>
        <div className="s-spread s-first">
          <figure className="s-page s-left">
            <Plate id="open" className="s-big" label="Plate one: an apple drawn in black stipple, lit by a lamp that follows your pointer.">
              {!print && <p className="s-flatname" aria-hidden="true">{PERSON.first}<br />{PERSON.last}</p>}
            </Plate>
            <figcaption className="s-folio"><span>Plate I</span>{print ? 'The lamp follows your pointer.' : 'Still life, apple.'}</figcaption>
          </figure>
          <div className="s-page s-right">
            <h1 className="s-name">{PERSON.name}</h1>
            <p className="s-line">{PERSON.line}</p>
            <section className="s-today" id="today" aria-labelledby="today-h" aria-live="polite">
              <h2 id="today-h" className="s-label">Today</h2>
              {latest ? (
                <>
                  <p className="s-date"><time dateTime={latest.date}>{formatDate(latest.date, { weekday: 'long', day: 'numeric', month: 'long' })}</time></p>
                  {latest.body.map((p) => <p key={p.slice(0, 24)} className="s-note">{p}</p>)}
                </>
              ) : (
                <p className="s-note">{NOW.status}</p>
              )}
              <a className="s-more" href="#notes">Earlier notes</a>
            </section>
          </div>
        </div>
      </header>

      <main id="main">
        {/* About: text on the left page, the apple turned on the right */}
        <section id="about" className="s-spread">
          <div className="s-page s-text">
            <h2 className="s-head">About</h2>
            {PERSON.about.map((p, i) => <p key={p.slice(0, 20)} className={i === 0 ? 's-body s-drop' : 's-body'}>{p}</p>)}
            <p className="s-aside">{PERSON.aside}</p>
          </div>
          <figure className="s-page s-fig">
            <Plate id="about" className="s-sticky" label="Plate two: the apple, turned." />
            <figcaption className="s-folio"><span>Plate II</span>The same apple, turned.</figcaption>
          </figure>
        </section>

        {/* Debate: a half title across the spread, the two titles at display size */}
        <section id="debate" className="s-debate">
          <h2 className="s-label s-center">{CHAPTERS[1].title}</h2>
          <div className="s-spread s-wins">
            {DEBATE.wins.map((w) => (
              <div className="s-page s-win" key={w.where}>
                <p className="s-champ">{w.title}</p>
                <h3>{w.event}</h3>
                <p className="s-where">{w.where}, {w.when}</p>
              </div>
            ))}
          </div>
          <div className="s-spread s-after">
            <div className="s-page s-next">
              <h3 className="s-label">Up next</h3>
              {DEBATE.next.map((n) => <p key={n.where}><b>{n.where}</b><span>{n.event}</span></p>)}
            </div>
            <div className="s-page s-team">
              <h3>{DEBATE.team.name}</h3>
              <p className="s-role">{DEBATE.team.role}</p>
              <p className="s-body">{DEBATE.team.line}</p>
              <p className="s-body">{DEBATE.team.record}</p>
              <a className="s-link" href={DEBATE.team.href}>{host(DEBATE.team.href)}</a>
            </div>
          </div>
        </section>

        {/* Research: the plate, and opposite it a title page and the abstract */}
        <section id="research" className="s-spread">
          <figure className="s-page s-fig">
            <Plate id="research" className="s-sticky" label="Plate three: the apple, turned again." />
            <figcaption className="s-folio"><span>Plate III</span>Frontispiece.</figcaption>
          </figure>
          <div className="s-page s-text">
            <h2 className="s-label">Research</h2>
            <article className="s-paper">
              <div className="s-title">
                <h3>{paper.title}</h3>
                <p className="s-by">{PERSON.name}</p>
                <p className="s-meta">{paper.status}. {paper.pages} pages.</p>
              </div>
              {paper.epigraph && (
                <blockquote>
                  <p>{paper.epigraph.text}</p>
                  <cite>{paper.epigraph.source}</cite>
                </blockquote>
              )}
              <h4 className="s-label s-center">Abstract</h4>
              <p className="s-body s-abstract">{paper.abstract}</p>
              <ol className="s-ladders">
                {(paper.ladders ?? []).map((l) => <li key={l.who}><b>{l.who}</b>, <i>{l.when}</i>. {l.where}</li>)}
              </ol>
              <p className="s-keys"><span className="s-label">Keywords</span>{(paper.keywords ?? []).join('; ')}</p>
              <p className="s-links">{paper.links.map((l) => <a className="s-link" key={l.label} href={l.href}>{l.label}</a>)}</p>
            </article>
            <article className="s-prayer">
              <h3>{prayer.title}</h3>
              <p className="s-meta">{prayer.status}</p>
              <p className="s-body">{prayer.abstract}</p>
            </article>
          </div>
        </section>

        {/* Work: eight plates on right-hand pages, captions opposite */}
        <section id="work" className="s-work">
          <div className="s-spread s-workhead">
            <h2 className="s-page s-head">Work</h2>
            <p className="s-page s-body">{CHAPTERS[4].body}</p>
          </div>
          {WORK.map((w, i) => (
            <article className={`s-spread s-item${i % 2 ? ' s-inset' : ''}`} key={w.slug}>
              <div className="s-page s-cap">
                <p className="s-label">Plate {ROMAN[i + 3]}. {w.kind}</p>
                <h3>{w.name}</h3>
                <p className="s-body">{w.line}</p>
                <p className="s-stack">{w.stack}</p>
                {w.href ? <a className="s-link" href={w.href} aria-label={`${w.name}: ${host(w.href)}`}>{host(w.href)}</a> : <p className="s-stack"><i>No public link</i></p>}
              </div>
              <div className="s-page s-shot">
                <img src={BASE + w.img} alt={`Screenshot of ${w.name}`} width={1200} height={700} loading="lazy" />
              </div>
            </article>
          ))}
        </section>

        {/* Notes and GitHub: an index, opposite the plate */}
        <section id="notes" className="s-spread">
          <div className="s-page s-text">
            <h2 className="s-head">Earlier notes</h2>
            {earlier.length > 0 ? (
              <div className="s-index">
                {earlier.map((n) => (
                  <details key={n.date}>
                    <summary><time dateTime={n.date}>{formatDate(n.date)}</time></summary>
                    {n.body.map((p) => <p key={p.slice(0, 24)} className="s-body">{p}</p>)}
                  </details>
                ))}
              </div>
            ) : (
              <p className="s-body">The note on the first page is the only one so far.</p>
            )}

            <div id="github" className="s-gh">
              <h2 className="s-head">Live from GitHub</h2>
              <p className="s-body">
                {gh.live && gh.commitsThisMonth != null ? <><b className="s-count">{gh.commitsThisMonth}</b> commits this month, read from GitHub as the page opened. </> : 'The repositories he pushes to. '}
                <a className="s-link" href={GITHUB.href}>{host(GITHUB.href)}</a>
              </p>
              {commits.length > 0 && (
                <>
                  <h3 className="s-label">Recent commits</h3>
                  <ol className="s-commits">
                    {commits.map((c) => <li key={c.href}><a href={c.href}>{c.message}</a><span>{c.repo}, {ago(c.at)}</span></li>)}
                  </ol>
                </>
              )}
              <h3 className="s-label">Repositories</h3>
              <ol className="s-repos">
                {gh.repos.map((r) => (
                  <li key={r.name}><a href={r.href}>{r.name}</a>{r.language && <i>{r.language}</i>}{r.description && <span>{r.description}</span>}</li>
                ))}
              </ol>
            </div>
          </div>
          <figure className="s-page s-fig">
            <Plate id="index" className="s-sticky" label="Plate twelve: the apple, from the far side." />
            <figcaption className="s-folio"><span>Plate XII</span>From the far side.</figcaption>
          </figure>
        </section>

        {/* Now: two facing pages of type */}
        <section id="now" className="s-spread s-now">
          <div className="s-page">
            <h2 className="s-label">Now</h2>
            <p className="s-club"><b>{NOW.club.title}.</b> {NOW.club.body}</p>
            <p className="s-status">{NOW.status}</p>
          </div>
          <div className="s-page">
            <h3 className="s-label">{NOW.reading.title}</h3>
            <p className="s-body">{NOW.reading.body}</p>
            <ul className="s-shelves">{NOW.reading.shelves.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </section>

        {/* Record: a list of honours, the two certificates tipped in opposite */}
        <section id="record" className="s-spread s-record">
          <div className="s-page">
            <h2 className="s-head">Record</h2>
            <ol className="s-honours">
              {HONORS.map((h, i) => <li key={h.what} className={i < 2 ? 's-top' : ''}><span className="s-num">{ROMAN[i]}</span><b>{h.what}</b><i>{h.detail}</i></li>)}
            </ol>
            <p className="s-stats">{STATS.map((s) => <span key={s.label}><b>{s.to}{s.suffix}</b>{s.label}</span>)}</p>
          </div>
          <div className="s-page s-certs">
            {AWARDS.map((a) => (
              <a key={a.site} className="s-cert" href={a.href}>
                <img src={BASE + a.img} alt={`WD Awards certificate for ${a.site}`} width={720} height={1018} loading="lazy" />
                <span><b>{a.site}</b>{a.note}</span>
              </a>
            ))}
          </div>
        </section>

        {/* Off the record: an appendix */}
        <section id="off" className="s-off">
          <h2 className="s-label s-center">Off the record</h2>
          <div className="s-spread">
            <div className="s-page">
              <h3 className="s-sub">Likes</h3>
              <ul className="s-likes">{LIKES.map((x) => <li key={x}>{x}</li>)}</ul>
              <h3 className="s-sub">Favourites</h3>
              <ul className="s-favs">{FAVOURITES.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="s-page">
              <h3 className="s-sub">Dislikes</h3>
              <ul className="s-hates">{DISLIKES.map((x) => <li key={x}>{x}</li>)}</ul>
              <h3 className="s-sub">Courses</h3>
              <ul className="s-courses">{COURSES.map((c) => <li key={c.title}><b>{c.provider}, {c.title}.</b> {c.note}</li>)}</ul>
            </div>
          </div>
        </section>

        {/* The close: the lamp goes behind the apple; Contact on the facing page */}
        <section id="contact" className="s-spread s-close">
          <figure className="s-page s-fig">
            <Plate id="close" className="s-big" label="The last plate: the apple lit from behind, a black shape with a stippled rim.">
              {!print && <p className="s-flatname" aria-hidden="true">{PERSON.first}<br />{PERSON.last}</p>}
            </Plate>
            <figcaption className="s-folio"><span>Plate XIII</span>Lit from behind.</figcaption>
          </figure>
          <div className="s-page s-contact">
            <h2 className="s-head">Contact</h2>
            <ul>
              {LINKS.map((l) => (
                <li key={l.label}><span className="s-label">{l.label}</span>{l.href ? <a href={l.href}>{l.value}</a> : <b>{l.value}</b>}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="s-foot">
        <p>Draft {N} of the portfolio. Not the live site.</p>
        <p>Riso grain after Robin Payot's Codrops shader, MIT, printed here in black. Apple scan from Poly Haven, CC0. Set in EB Garamond and Instrument Sans.</p>
      </footer>
    </div>
    </Printing.Provider>
  );
}
