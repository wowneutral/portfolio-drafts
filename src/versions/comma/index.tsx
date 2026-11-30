// Draft 126, The comma. The glass stage is after pmndrs/examples "router-transitions" (MIT); see Stage.tsx.
import { Fragment, lazy, Suspense, useEffect, useRef, useState } from 'react';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import {
  PERSON, DEBATE, RESEARCH, WORK, HONORS, AWARDS, STATS, NOW, COURSES, LIKES, DISLIKES, FAVOURITES, LINKS, GITHUB,
} from '@/content';
import { useVersion } from '@/lib/version';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { still, isPhone, cn } from '@/lib/utils';
import { CHAPTERS } from './plan';
import type { Live } from './Stage';
import './comma.css';

const Stage = lazy(() => import('./Stage'));
const BASE = import.meta.env.BASE_URL;
const [PAPER, WESS] = RESEARCH;

function hasWebGL() {
  if (new URLSearchParams(location.search).has('flat')) return false;
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

const A = ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) => (
  <a className={className} href={href} rel={href.startsWith('http') ? 'noopener' : undefined}>{children}</a>
);
const host = (href: string) => href.replace(/^https:\/\//, '').replace(/\/$/, '');

/** A list set as one running sentence: items closed with semicolons, the last with a full stop. */
function Run({ items, className }: { items: readonly React.ReactNode[]; className?: string }) {
  return (
    <ul className={cn('run', className)}>
      {items.map((it, i) => <li key={i}>{it}{i < items.length - 1 ? '; ' : '.'}</li>)}
    </ul>
  );
}

/** The chapter's word as its real heading. Seen as flat type only when the glass stage is not running. */
function Band({ i, set }: { i: number; set: (i: number, el: HTMLElement | null) => void }) {
  const c = CHAPTERS[i];
  return (
    <div className="band" ref={(el) => set(i, el)}>
      <h2 className="word">{c.word}<span className="mk" aria-hidden="true">{c.flat}</span></h2>
    </div>
  );
}

export default function Comma() {
  useVersion('comma');
  const [flat] = useState(() => still || !hasWebGL());
  const [phone, setPhone] = useState(isPhone);
  const [chapter, setChapter] = useState(0);
  const [running, setRunning] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const bands = useRef<(HTMLElement | null)[]>([]);
  const live = useRef<Live>({ inView: 1 }).current;
  const setBand = (i: number, el: HTMLElement | null) => { bands.current[i] = el; };

  const { notes, loaded } = useNotes();
  const gh = useGitHub();

  // One canvas for five bands. It sits on the band nearest the viewport and moves, with its word and mark,
  // only while it is off screen: at the midpoint of the gap between two bands.
  useEffect(() => {
    if (flat) return;
    let cur = 0, on = true;
    const place = () => {
      const vh = window.innerHeight, top0 = root.current!.getBoundingClientRect().top;
      const rects = bands.current.map((b) => b!.getBoundingClientRect());
      const away = rects.map((r) => (r.bottom < 0 ? -r.bottom : r.top > vh ? r.top - vh : 0));
      if (away[cur] > 0) {
        const best = away.indexOf(Math.min(...away));
        if (best !== cur) {
          cur = best;
          setChapter(best);
          if (!import.meta.env.VITE_HASH) history.replaceState(null, '', best ? `#${CHAPTERS[best].id}` : location.pathname);
        }
      }
      const r = rects[cur], el = stage.current!;
      el.style.top = `${r.top - top0}px`;
      el.style.height = `${r.height}px`;
      live.inView = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0)) / r.height;
      if (live.inView > 0 !== on) { on = live.inView > 0; setRunning(on); }
    };
    const size = () => { setPhone(isPhone()); place(); };
    place();
    window.addEventListener('scroll', place, { passive: true });
    window.addEventListener('resize', size);
    const ro = new ResizeObserver(place);
    ro.observe(root.current!);
    return () => { window.removeEventListener('scroll', place); window.removeEventListener('resize', size); ro.disconnect(); };
  }, [flat, live]);

  const nav = (
    <nav className="chapters" aria-label="Chapters">
      {CHAPTERS.map((c, i) => (
        <a key={c.id} href={`#${c.id}`} aria-current={!flat && i === chapter ? 'true' : undefined}>{c.word}<span aria-hidden="true">{c.flat}</span></a>
      ))}
    </nav>
  );
  const latest = notes[0];

  return (
    <div className={cn('v-comma', flat && 'is-flat')} ref={root}>
      <a className="skip-x" href="#main">Skip to content</a>

      {!flat && (
        <div className="stage" ref={stage}>
          <div className="glass" aria-hidden="true"><Suspense fallback={null}><Stage chapter={chapter} live={live} phone={phone} running={running} /></Suspense></div>
          {nav}
        </div>
      )}

      <header className="hero" id="armaan">
        {flat && nav}
        <div className="band" ref={(el) => setBand(0, el)} />
        <div className="sig">
          <div>
            <h1>
              <span className="word">{PERSON.first}<span className="mk" aria-hidden="true">,</span></span>{' '}
              <span className="sur">{PERSON.last}</span>
            </h1>
            <p className="line">{PERSON.line}</p>
          </div>
          <p className="hint">Scroll: the sentence continues.</p>
        </div>
      </header>

      <main id="main">
        <section className="copy about" aria-labelledby="c-about">
          <h2 id="c-about" className="sr-only-x">About</h2>
          <p className="lead">{PERSON.about[0]}</p>
          <p className="aside">{PERSON.aside}</p>
          <p className="second">{PERSON.about[1]}</p>

          <div className="now">
            <h3 className="status">{NOW.status}</h3>
            <div className="reading">
              <h3>{NOW.reading.title}</h3>
              <ul className="shelves">{NOW.reading.shelves.map((s, i) => <li key={s}>{s}{i < 2 ? ',' : '.'}</li>)}</ul>
              <p>{NOW.reading.body}</p>
            </div>
            <div className="club">
              <h3>{NOW.club.title}</h3>
              <p>{NOW.club.body}</p>
            </div>
          </div>
        </section>

        <section className="chapter" id="debater">
          <Band i={1} set={setBand} />
          <div className="copy debate">
            <div className="wins">
              {DEBATE.wins.map((w, i) => (
                <article className="win" key={w.where}>
                  <h3 className="champ">{w.title}<span aria-hidden="true">{i === 0 ? ',' : '.'}</span></h3>
                  <p className="ev"><strong>{w.event}</strong><em>{w.where}, {w.when}</em></p>
                </article>
              ))}
            </div>

            <div className="next">
              <h3>Up next</h3>
              <ul>
                {DEBATE.next.map((n) => <li key={n.where}><strong>{n.event}</strong><em>{n.where}</em></li>)}
              </ul>
            </div>

            <article className="team">
              <div className="who">
                <h3>{DEBATE.team.name}</h3>
                <p className="role">{DEBATE.team.role}</p>
              </div>
              <div className="what">
                <p className="big">{DEBATE.team.line}</p>
                <p>{DEBATE.team.record}</p>
                <p className="go"><A href={DEBATE.team.href}>{host(DEBATE.team.href)}</A><A href={DEBATE.team.github}>{host(DEBATE.team.github)}</A></p>
              </div>
            </article>
          </div>
        </section>

        <section className="chapter" id="researcher">
          <Band i={2} set={setBand} />
          <div className="copy research">
            <div className="paper">
              <h3>{PAPER.title}</h3>
              <p className="meta">{PAPER.status}, {PAPER.pages} pages</p>
            </div>
            <p className="abstract">{PAPER.abstract}</p>
            <div className="side">
              <h4>Keywords</h4>
              <p className="keys">{PAPER.keywords!.join(', ')}.</p>
              <h4>Read it</h4>
              <ul className="plinks">{PAPER.links.map((l) => <li key={l.label}><A href={l.href}>{l.label}</A></li>)}</ul>
            </div>

            <figure className="epi">
              <blockquote>{PAPER.epigraph!.text}</blockquote>
              <figcaption>{PAPER.epigraph!.source}</figcaption>
            </figure>

            <div className="rungs">
              <h4>The ladder, three times</h4>
              <ol>
                {PAPER.ladders!.map((l) => (
                  <li key={l.who}><span className="when">{l.when}</span><strong>{l.who}</strong><em>{l.where}</em></li>
                ))}
              </ol>
            </div>

            <article className="wess">
              <h3>{WESS.title}</h3>
              <p className="meta">{WESS.status}</p>
              <p>{WESS.abstract}</p>
            </article>
          </div>
        </section>

        <section className="chapter" id="builder">
          <Band i={3} set={setBand} />
          <div className="copy build">
            <div className="work">
              {WORK.map((w) => {
                const shot = <img src={BASE + w.img} alt={`${w.name}, screenshot`} width={1200} height={680} loading="lazy" decoding="async" />;
                return (
                  <article className="piece" key={w.slug}>
                    {w.href ? <a className="shot" href={w.href} rel="noopener" tabIndex={-1} aria-hidden="true">{shot}</a> : <div className="shot">{shot}</div>}
                    <h3>{w.name}<em>{w.kind}</em></h3>
                    <p>{w.line}</p>
                    <p className="meta">{w.stack}</p>
                    {w.href && <p className="go"><A href={w.href}>{host(w.href)}</A></p>}
                  </article>
                );
              })}
            </div>

            <section className="today" id="today" aria-labelledby="c-today">
              <div className="day">
                <h3 id="c-today">Today</h3>
                {latest && <p className="date"><time dateTime={latest.date}>{formatDate(latest.date)}</time><span aria-hidden="true">:</span></p>}
              </div>
              <div className="said">
                {latest
                  ? latest.body.map((p, i) => <p className="note" key={i}>{p}</p>)
                  : <p className="note wait">{loaded ? 'Nothing posted yet. The next note lands here.' : 'Opening the notebook.'}</p>}
                {notes.length > 1 && (
                  <div className="earlier">
                    <h4>Earlier</h4>
                    {notes.slice(1).map((n) => (
                      <details key={n.date}>
                        <summary><time dateTime={n.date}>{formatDate(n.date)}</time></summary>
                        {n.body.map((p, i) => <p key={i}>{p}</p>)}
                      </details>
                    ))}
                  </div>
                )}
              </div>
            </section>

            <section className="gh" id="github" aria-labelledby="c-gh">
              <span className="brace" aria-hidden="true">{'{'}</span>
              <div className="inside">
                <div className="ghead">
                  <h3 id="c-gh">Live from GitHub</h3>
                  {gh.live && gh.commitsThisMonth != null && <p className="count">{gh.commitsThisMonth} commits this month</p>}
                  <p className="go"><A href={GITHUB.href}>{host(GITHUB.href)}</A></p>
                </div>
                <div className="feed">
                  {gh.activity.length > 0 && (
                    <ol className="commits">
                      {gh.activity.slice(0, 5).map((a) => (
                        <li key={a.href}><A href={a.href}>{a.message}</A><span className="meta">{a.repo}, {ago(a.at)}</span></li>
                      ))}
                    </ol>
                  )}
                  <ul className="repos">
                    {gh.repos.slice(0, 6).map((r) => (
                      <li key={r.name}>
                        <span className="key"><A href={r.href}>{r.name}</A><span aria-hidden="true">:</span></span>
                        <span className="val">
                          {r.description && <span>{r.description}</span>}
                          {r.language && <span className="meta">{r.language}{r.pushedAt ? `, pushed ${ago(r.pushedAt)}` : ''}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <span className="brace" aria-hidden="true">{'}'}</span>
            </section>
          </div>
        </section>

        <section className="copy record" id="record" aria-labelledby="c-record">
          <h2 id="c-record">The record</h2>
          <Run className="honors" items={HONORS.map((h) => <Fragment key={h.what}><strong>{h.what}</strong>, <em>{h.detail}</em></Fragment>)} />
          <div className="certs">
            {AWARDS.map((a) => (
              <a key={a.site} href={a.href} rel="noopener">
                <img src={BASE + a.img} alt={`Certificate: ${a.site}`} width={720} height={1018} loading="lazy" decoding="async" />
                <strong>{a.site}</strong>
                <span>{a.note}</span>
              </a>
            ))}
          </div>
          <Run className="stats" items={STATS.map((s) => <Fragment key={s.label}><strong>{s.to}{s.suffix}</strong> {s.label}</Fragment>)} />

          <div className="off">
            <span className="paren" aria-hidden="true">(</span>
            <div className="groups">
              <h2>Off the record</h2>
              <div><h3>Likes</h3><Run items={LIKES} /></div>
              <div><h3>Dislikes</h3><Run items={DISLIKES} /></div>
              <div><h3>Favourites</h3><Run items={FAVOURITES} /></div>
              <div>
                <h3>Courses</h3>
                <ul className="courses">{COURSES.map((c) => <li key={c.title}><strong>{c.title}</strong>, {c.provider}. <em>{c.note}</em></li>)}</ul>
              </div>
            </div>
            <span className="paren" aria-hidden="true">)</span>
          </div>
        </section>

        <section className="chapter last" id="seth">
          <Band i={4} set={setBand} />
          <div className="copy contact">
            <div className="reach">
              <h3>Contact</h3>
              <A className="mail" href={LINKS[0].href}>{LINKS[0].value}</A>
            </div>
            <dl>
              {LINKS.slice(1).map((l) => (
                <div key={l.label}><dt>{l.label}</dt><dd>{l.href ? <A href={l.href}>{l.value}</A> : l.value}</dd></div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="colophon">
        <p>Draft 126 of the portfolio. Not the live site.</p>
        <p>Glass scene after pmndrs/examples router-transitions, MIT. Light: Poly Haven, CC0. Type: Instrument Sans and Newsreader.</p>
      </footer>
    </div>
  );
}
