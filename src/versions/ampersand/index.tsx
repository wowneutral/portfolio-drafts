// Draft 127, The ampersand. The glass stage is after pmndrs/examples "router-transitions" (MIT); see Stage.tsx.
import { Fragment, lazy, Suspense, useEffect, useRef, useState } from 'react';
import '@fontsource/anton';
import '@fontsource-variable/hanken-grotesk';
import {
  PERSON, DEBATE, RESEARCH, WORK, HONORS, AWARDS, STATS, NOW, COURSES, LIKES, DISLIKES, FAVOURITES, LINKS, GITHUB,
  CHAPTERS as STORY,
} from '@/content';
import { useVersion } from '@/lib/version';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { still, isPhone, cn } from '@/lib/utils';
import { CHAPTERS } from './plan';
import type { Live } from './Stage';
import './ampersand.css';

const Stage = lazy(() => import('./Stage'));
const BASE = import.meta.env.BASE_URL;
const [PAPER, WESS] = RESEARCH;
const [NOVICE, OPEN] = DEBATE.wins;
const MITEZ = WORK[0];
const story = (id: string) => STORY.find((c) => c.id === id)!.body;
// "I founded Skeptical, ... and I am its head coach. I still compete." split either side of the glass.
const COACH = story('coach');
const cut = COACH.lastIndexOf('. ') + 1;
const [COACH_L, COACH_R] = [COACH.slice(0, cut), COACH.slice(cut + 1)];

function hasWebGL() {
  if (new URLSearchParams(location.search).has('flat')) return false;
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

const A = ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) => (
  <a className={className} href={href} rel={href.startsWith('http') ? 'noopener' : undefined}>{children}</a>
);
const host = (href: string) => href.replace(/^https:\/\//, '').replace(/\/$/, '');
const Amp = ({ className }: { className?: string }) => <span className={cn('amp', className)} aria-hidden="true">&amp;</span>;

/** A list set as one running sentence. */
function Run({ items, className }: { items: readonly React.ReactNode[]; className?: string }) {
  return (
    <ul className={cn('run', className)}>
      {items.map((it, i) => <li key={i}>{it}{i < items.length - 1 ? '; ' : '.'}</li>)}
    </ul>
  );
}

/** A band: the word behind the glass, with one block of copy either side of it. The word is the section's real heading. */
function Band({ i, set, left, right, top }: { i: number; set: (i: number, el: HTMLElement | null) => void; left: React.ReactNode; right: React.ReactNode; top?: React.ReactNode }) {
  const c = CHAPTERS[i];
  return (
    <div className={cn('pairband', `pb-${c.id}`)}>
      {top}
      <div className="band" ref={(el) => set(i, el)}>
        <h2 className="word">{c.pair ? <>{c.pair[0]} <span className="mk">&amp;</span> {c.pair[1]}</> : <>{c.word}<span className="mk" aria-hidden="true"> &amp;</span></>}</h2>
      </div>
      <div className="side l">{left}</div>
      <div className="side r">{right}</div>
    </div>
  );
}

export default function Ampersand() {
  useVersion('ampersand');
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

  // One canvas for five bands. It sits on the band nearest the viewport and moves, with its word,
  // only while it is off screen: so the word changes by a hard cut and the ampersand stays.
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
    <nav className="chapters" aria-label="Sections">
      {CHAPTERS.map((c, i) => (
        <Fragment key={c.id}>
          {i > 0 && <span className="and" aria-hidden="true">&amp;</span>}
          <a href={`#${c.id}`} aria-current={!flat && i === chapter ? 'true' : undefined}>{c.label}</a>
        </Fragment>
      ))}
    </nav>
  );
  const latest = notes[0];

  return (
    <div className={cn('v-ampersand', flat && 'is-flat')} ref={root}>
      <a className="skip-x" href="#main">Skip to content</a>

      {!flat && (
        <div className="stage" ref={stage}>
          <div className="glass" aria-hidden="true"><Suspense fallback={null}><Stage chapter={chapter} phone={phone} running={running} /></Suspense></div>
        </div>
      )}

      <header className="hero" id="champion">
        {nav}
        <Band
          i={0} set={setBand}
          top={
            <div className="id">
              <h1>{PERSON.name}</h1>
              <p className="line">{PERSON.line}</p>
            </div>
          }
          left={<><h3 className="ev">{NOVICE.event}</h3><p className="at">{NOVICE.title}, {NOVICE.where}, {NOVICE.when}</p></>}
          right={<><h3 className="ev">{OPEN.event}</h3><p className="at">{OPEN.title}, {OPEN.where}, {OPEN.when}</p></>}
        />
      </header>

      <main id="main">
        <section className="copy about" aria-labelledby="c-about">
          <h2 id="c-about" className="label">About</h2>
          <p className="lead">{PERSON.about[0]}</p>
          <p className="second">{PERSON.about[1]}</p>
          <p className="aside">{PERSON.aside}</p>

          <div className="next">
            <h3 className="label">Up next</h3>
            <div className="duo">
              <p><strong>{DEBATE.next[0].where}</strong><span>{DEBATE.next[0].event}</span></p>
              <Amp />
              <p><strong>{DEBATE.next[1].where}</strong><span>{DEBATE.next[1].event}</span></p>
            </div>
          </div>

          <div className="now">
            <h3 className="status">{NOW.status}</h3>
            <div className="reading">
              <h3 className="label">{NOW.reading.title}</h3>
              <p className="shelves">{NOW.reading.shelves.join(', ')}</p>
              <p>{NOW.reading.body}</p>
            </div>
            <div className="club">
              <h3 className="label">{NOW.club.title}</h3>
              <p>{NOW.club.body}</p>
            </div>
          </div>
        </section>

        <section className="chapter" id="coach">
          <Band
            i={1} set={setBand}
            left={<p className="said-l">{COACH_L}</p>}
            right={<p className="said-r">{COACH_R}</p>}
          />
          <div className="copy coachcopy">
            <article className="team">
              <h3>{DEBATE.team.name}</h3>
              <p className="role">{DEBATE.team.role}</p>
              <p className="big">{DEBATE.team.line}</p>
              <p>{DEBATE.team.record}</p>
              <p className="go"><A href={DEBATE.team.href}>{host(DEBATE.team.href)}</A><A href={DEBATE.team.github}>{host(DEBATE.team.github)}</A></p>
            </article>
            <Amp className="huge" />
            <article className="mitez">
              <h3>{MITEZ.name}</h3>
              <p className="role">{MITEZ.kind}</p>
              <p className="big">{story('mitez')}</p>
              <p className="go"><A href={MITEZ.href!}>{host(MITEZ.href!)}</A></p>
            </article>
          </div>
        </section>

        <section className="chapter" id="author">
          <Band
            i={2} set={setBand}
            left={<><p className="kind">{PAPER.status}</p><p className="title-s">{PAPER.short}</p></>}
            right={<><p className="kind">{WESS.status}</p><p className="title-s">{WESS.short}</p></>}
          />
          <div className="copy research">
            <h3 className="paper">{PAPER.title}</h3>
            <p className="meta pmeta">{PAPER.status}, {PAPER.pages} pages</p>
            <p className="abstract">{PAPER.abstract}</p>
            <div className="side-r">
              <h4 className="label">Keywords</h4>
              <p className="keys">{PAPER.keywords!.join(', ')}.</p>
              <h4 className="label">Read it</h4>
              <ul className="plinks">{PAPER.links.map((l) => <li key={l.label}><A href={l.href}>{l.label}</A></li>)}</ul>
            </div>

            <figure className="epi">
              <blockquote>{PAPER.epigraph!.text}</blockquote>
              <figcaption>{PAPER.epigraph!.source}</figcaption>
            </figure>

            <div className="rungs">
              <h4 className="label">The ladder, three times</h4>
              <ol>
                {PAPER.ladders!.map((l) => (
                  <li key={l.who}><span className="when">{l.when}</span><strong>{l.who}</strong><em>{l.where}</em></li>
                ))}
              </ol>
            </div>

            <article className="wess">
              <Amp className="huge" />
              <div>
                <h3>{WESS.title}</h3>
                <p className="meta">{WESS.status}</p>
                <p>{WESS.abstract}</p>
              </div>
            </article>
          </div>
        </section>

        <section className="chapter" id="builder">
          <Band
            i={3} set={setBand}
            left={<><p className="kind">Work</p><p className="said-s">{story('builds')}</p></>}
            right={<><p className="kind">Live from GitHub</p><p className="said-s"><A href={GITHUB.href}>{host(GITHUB.href)}</A></p></>}
          />
          <div className="copy build">
            {[0, 2, 4, 6].map((n, row) => (
              <div className={cn('workpair', row % 2 && 'flip')} key={n}>
                {[WORK[n], WORK[n + 1]].map((w, j) => {
                  const shot = <img src={BASE + w.img} alt={`${w.name}, screenshot`} width={1200} height={680} loading="lazy" decoding="async" />;
                  return (
                    <Fragment key={w.slug}>
                      {j === 1 && <Amp />}
                      <article className="piece">
                        {w.href ? <a className="shot" href={w.href} rel="noopener" tabIndex={-1} aria-hidden="true">{shot}</a> : <div className="shot">{shot}</div>}
                        <h3>{w.name}</h3>
                        <p className="kind">{w.kind}</p>
                        <p>{w.line}</p>
                        <p className="meta">{w.stack}</p>
                        {w.href && <p className="go"><A href={w.href}>{host(w.href)}</A></p>}
                      </article>
                    </Fragment>
                  );
                })}
              </div>
            ))}

            <div className="daypair">
              <section className="today" id="today" aria-labelledby="c-today">
                <h3 id="c-today" className="label">Today</h3>
                {latest && <p className="date"><time dateTime={latest.date}>{formatDate(latest.date)}</time></p>}
                {latest
                  ? latest.body.map((p, i) => <p className="note" key={i}>{p}</p>)
                  : <p className="note">{loaded ? 'Nothing posted yet. The next note lands here.' : 'Opening the notebook.'}</p>}
                {notes.length > 1 && (
                  <div className="earlier">
                    <h4 className="label">Earlier</h4>
                    {notes.slice(1).map((n) => (
                      <details key={n.date}>
                        <summary><time dateTime={n.date}>{formatDate(n.date)}</time></summary>
                        {n.body.map((p, i) => <p key={i}>{p}</p>)}
                      </details>
                    ))}
                  </div>
                )}
              </section>
              <Amp />
              <section className="gh" id="github" aria-labelledby="c-gh">
                <h3 id="c-gh" className="label">Live from GitHub</h3>
                {gh.live && gh.commitsThisMonth != null && <p className="count">{gh.commitsThisMonth} commits this month</p>}
                {gh.activity.length > 0 && (
                  <ol className="commits">
                    {gh.activity.slice(0, 4).map((a) => (
                      <li key={a.href}><A href={a.href}>{a.message}</A><span className="meta">{a.repo}, {ago(a.at)}</span></li>
                    ))}
                  </ol>
                )}
                <ul className="repos">
                  {gh.repos.slice(0, 6).map((r) => (
                    <li key={r.name}>
                      <A className="rname" href={r.href}>{r.name}</A>
                      {r.description && <span>{r.description}</span>}
                      {r.language && <span className="meta">{r.language}{r.pushedAt ? `, pushed ${ago(r.pushedAt)}` : ''}</span>}
                    </li>
                  ))}
                </ul>
                <p className="go"><A href={GITHUB.href}>{host(GITHUB.href)}</A></p>
              </section>
            </div>
          </div>
        </section>

        <section className="copy record" id="record" aria-labelledby="c-record">
          <h2 id="c-record" className="rhead">The record</h2>
          <Run className="honors" items={HONORS.map((h) => <Fragment key={h.what}><strong>{h.what}</strong>, {h.detail}</Fragment>)} />
          <div className="certs">
            {AWARDS.map((a) => (
              <a key={a.site} href={a.href} rel="noopener">
                <img src={BASE + a.img} alt={`Certificate: ${a.site}`} width={720} height={1018} loading="lazy" decoding="async" />
                <strong>{a.site}</strong>
                <span>{a.note}</span>
              </a>
            ))}
          </div>
          <ul className="stats">{STATS.map((s) => <li key={s.label}><strong>{s.to}{s.suffix}</strong><span>{s.label}</span></li>)}</ul>

          <div className="off">
            <h2 className="rhead">Off the record</h2>
            <div className="groups">
              <div><h3 className="label">Likes</h3><Run items={LIKES} /></div>
              <div><h3 className="label">Dislikes</h3><Run items={DISLIKES} /></div>
              <div><h3 className="label">Favourites</h3><Run items={FAVOURITES} /></div>
              <div>
                <h3 className="label">Courses</h3>
                <ul className="courses">{COURSES.map((c) => <li key={c.title}><strong>{c.title}</strong>, {c.provider}. {c.note}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section className="chapter last" id="seth">
          <Band i={4} set={setBand} left={null} right={null} />
          <div className="copy contact">
            <h3 className="label">Contact</h3>
            <A className="mail" href={LINKS[0].href}>{LINKS[0].value}</A>
            <dl>
              {LINKS.slice(1).map((l) => (
                <div key={l.label}><dt>{l.label}</dt><dd>{l.href ? <A href={l.href}>{l.value}</A> : l.value}</dd></div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="colophon">
        <p>Draft 127 of the portfolio. Not the live site.</p>
        <p>Glass scene after pmndrs/examples router-transitions, MIT. Light: Poly Haven, CC0. Type: Anton and Hanken Grotesk.</p>
      </footer>
    </div>
  );
}
