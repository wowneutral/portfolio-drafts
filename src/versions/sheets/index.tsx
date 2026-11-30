// Draft 101: the sheets. Everything he has to show is on a sheet of real paper, on one pinned stage
// beside the copy. The paper is Paperlab by Noor Mtir (Apache-2.0), kept as its author made it.
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import '@fontsource-variable/hanken-grotesk/wght.css';
import './sheets.css';
import { AWARDS, CHAPTERS, COURSES, DEBATE, DISLIKES, FAVOURITES, GITHUB, HONORS, LIKES, LINKS, NOW, PERSON, RESEARCH, WORK } from '@/content';
import { ago, useGitHub } from '@/lib/github';
import { formatDate, useNotes } from '@/lib/notes';
import { gsap } from '@/lib/scroll';
import { clamp, coarse, isPhone, still } from '@/lib/utils';
import { useVersion } from '@/lib/version';
import { Paper, supportsWebGL } from './paperlab/paperlab.js';
import { PEEL, stage } from './stage';

const Stage = lazy(() => import('./Stage'));
const BASE = import.meta.env.BASE_URL;
const paper = RESEARCH[0];
const wess = RESEARCH[1];
const { keywords = [], ladders = [], epigraph = { text: '', source: '' } } = paper;
const chapter = (id: string) => CHAPTERS.find((c) => c.id === id)!;
const host = (href: string) => href.replace(/^https?:\/\//, '').replace(/\/$/, '');

const NAV = [['about', 'About'], ['debate', 'Debate'], ['research', 'Research'], ['work', 'Work'], ['today', 'Today'], ['github', 'GitHub'], ['contact', 'Contact']] as const;

function Out({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={href} rel={href.startsWith('http') ? 'noopener' : undefined}>{children}</a>;
}

function Head({ label, title, id }: { label: string; title: string; id: string }) {
  return (
    <header className="sh-head">
      <h2 id={`${id}-h`}><span className="sh-run">{label}.</span> {title}</h2>
    </header>
  );
}

export default function Sheets() {
  const [phone, setPhone] = useState(isPhone);
  useVersion('sheets', { anchorOffset: useMemo(() => (isPhone() ? -Math.round(window.innerHeight * 0.45) : 0), []) });
  const [webgl] = useState(() => !new URLSearchParams(location.search).has('flat') && supportsWebGL());
  const [fonts, setFonts] = useState(false);
  const [awake, setAwake] = useState(true);
  const [turned, setTurned] = useState(false);
  const [open, setOpen] = useState(0);
  const col = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; from: number } | null>(null);

  const { notes, loaded } = useNotes();
  const gh = useGitHub();
  const latest = notes[0];
  const shown = notes[open] ?? latest;

  // What gets printed on the letter and on the slip.
  const letter = shown ? `${formatDate(shown.date)}\n\n${shown.body.join('\n\n')}` : NOW.status;
  const slip = useMemo(() => {
    const lines = gh.activity.length
      ? gh.activity.slice(0, 5).map((a) => `${a.message}\n${a.repo}, ${ago(a.at)}`)
      : gh.repos.slice(0, 6).map((r) => (r.description ? `${r.name}\n${r.description}` : r.name));
    return [host(GITHUB.href), ...lines].join('\n\n');
  }, [gh.activity, gh.repos]);

  // The sheets are printed in these two faces: have them ready before the canvas sets type.
  useEffect(() => {
    let live = true;
    const done = () => live && setFonts(true);
    const t = window.setTimeout(done, 1600);
    Promise.all([document.fonts.load('400 40px "Newsreader Variable"'), document.fonts.load('400 40px "Hanken Grotesk Variable"')]).then(done, done);
    return () => { live = false; window.clearTimeout(t); };
  }, []);

  // Where each section and each project sits on the page, for the stage to read.
  useEffect(() => {
    const el = col.current;
    if (!el) return;
    const mark = (n: Element, id: string) => { const r = n.getBoundingClientRect(); return { id, top: r.top + window.scrollY, h: r.height }; };
    const measure = () => {
      stage.marks = [...el.querySelectorAll('[data-scene]')].map((n) => mark(n, n.getAttribute('data-scene')!));
      stage.works = [...el.querySelectorAll('[data-work]')].map((n) => mark(n, n.id));
      setPhone(isPhone());
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); stage.marks = []; stage.works = []; stage.scene = 'name'; stage.peel = PEEL.rest; stage.turned = false; };
  }, []);

  // Rendering stops when the stage is off screen or the tab is hidden.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let seen = true;
    const set = () => setAwake(seen && !document.hidden);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; set(); });
    io.observe(el);
    document.addEventListener('visibilitychange', set);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', set); };
  }, [webgl]);

  useEffect(() => {
    if (coarse || still) return;
    const move = (e: PointerEvent) => { stage.mx = (e.clientX / window.innerWidth) * 2 - 1; stage.my = (e.clientY / window.innerHeight) * 2 - 1; };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  const turn = (on: boolean) => { setTurned(on); stage.turned = on; stage.peel = PEEL.rest; };
  const release = () => { if (!drag.current) return; drag.current = null; turn(stage.peel > PEEL.flip ? !stage.turned : stage.turned); };

  const pick = (i: number) => {
    setOpen(i);
    if (!still) gsap.fromTo(stage.refold, { v: 1 }, { v: 0, duration: 1.5, ease: 'power2.inOut', overwrite: true });
  };

  return (
    <div className={`v-sheets${webgl ? '' : ' is-plain'}`}>
      <a className="skip-x" href="#main">Skip to content</a>
      <main id="main" className="sh-main">
        <div className="sh-col" ref={col}>
          <div data-scene="name">
            <header className="sh-hero" id="top">
              <nav className="sh-nav" aria-label="Sections">
                {NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
              </nav>
              <div className="sh-title">
                <h1>{PERSON.first} <span>{PERSON.last}</span></h1>
                <p className="sh-line">{PERSON.line}</p>
                {webgl ? (
                  <p className="sh-hint">
                    <span>Drag the corner, or</span>{' '}
                    <button type="button" aria-pressed={turned} onClick={() => turn(!turned)}>Turn the sheet over</button>
                  </p>
                ) : (
                  <div className="sh-flat"><Paper sheet={{ width: 1.5, height: 1 }} stock="printer" content={{ type: 'text', text: PERSON.name }} /></div>
                )}
              </div>
            </header>

            <section className="sh-sec sh-about" id="about" aria-labelledby="about-h">
              <h2 className="sh-label" id="about-h">About</h2>
              <p className="sh-lead">{PERSON.about[0]}</p>
              <p>{PERSON.about[1]}</p>
              <p className="sh-back"><span className="sh-label">On the back of the sheet</span>{PERSON.aside}</p>
            </section>
          </div>

          <section className="sh-sec sh-debate" id="debate" data-scene="debate" aria-labelledby="debate-h">
            <Head id="debate" label={chapter('debate').label} title={chapter('debate').title} />
            <ol className="sh-wins">
              {DEBATE.wins.map((w) => (
                <li key={w.where}>
                  <p className="sh-champ">{w.title}</p>
                  <p className="sh-event">{w.event}</p>
                  <p className="sh-where">{w.where}, {w.when}</p>
                </li>
              ))}
            </ol>
            <div className="sh-next">
              <h3 className="sh-label">Up next</h3>
              {DEBATE.next.map((n) => <p key={n.where}><strong>{n.where}</strong>{n.event}</p>)}
            </div>
            <article className="sh-team">
              <h3>{DEBATE.team.name}</h3>
              <p className="sh-role">{DEBATE.team.role}</p>
              <p>{DEBATE.team.line}</p>
              <p className="sh-note">{DEBATE.team.record}</p>
              <Out className="sh-go" href={DEBATE.team.href}>{host(DEBATE.team.href)}</Out>
            </article>
          </section>

          <section className="sh-sec sh-research" id="research" data-scene="research" aria-labelledby="research-h">
            <Head id="research" label={chapter('research').label} title={chapter('research').title} />
            <h3 className="sh-paper">{paper.title}</h3>
            <p className="sh-label">{paper.status}. {paper.pages} pages.</p>
            <p className="sh-lead">{paper.abstract}</p>
            <ul className="sh-links">
              {paper.links.map((l) => <li key={l.label}><Out href={l.href}>{l.label}</Out></li>)}
            </ul>
            <div className="sh-keys">
              <h4 className="sh-label">Keywords</h4>
              <p>{keywords.join(', ')}</p>
            </div>
            <div className="sh-ladders">
              <h4 className="sh-label">One ladder, three hands</h4>
              <ol>
                {ladders.map((l) => (
                  <li key={l.who}>
                    <span className="sh-when">{l.when}</span>
                    <strong>{l.who}</strong>
                    <span>{l.where}</span>
                  </li>
                ))}
              </ol>
            </div>
            <blockquote className="sh-quote">
              <p>{epigraph.text}</p>
              <cite>{epigraph.source}</cite>
            </blockquote>
          </section>

          <section className="sh-sec sh-wess" data-scene="wess" aria-labelledby="wess-h">
            <h3 id="wess-h" className="sh-paper">{wess.title}</h3>
            <p className="sh-label">Translation. {wess.status}.</p>
            <p>{wess.abstract}</p>
          </section>

          <section className="sh-sec sh-work" id="work" data-scene="work" aria-labelledby="work-h">
            <Head id="work" label={chapter('builds').label} title={chapter('builds').title} />
            <p className="sh-lead">{chapter('builds').body}</p>
            {WORK.map((w) => (
              <article key={w.slug} id={`work-${w.slug}`} data-work className="sh-item">
                <p className="sh-n" aria-hidden="true">{w.n}</p>
                <div>
                  <h3>{w.name}</h3>
                  <p className="sh-label">{w.kind}</p>
                  <img className="sh-shot" src={BASE + w.img} alt={`${w.name}, a screenshot`} loading="lazy" width="1200" height="660" />
                  <p>{w.line}</p>
                  <p className="sh-stack">{w.stack}</p>
                  {w.href && <Out className="sh-go" href={w.href}>{host(w.href)}</Out>}
                </div>
              </article>
            ))}
          </section>

          <section className="sh-sec sh-today" id="today" data-scene="today" aria-labelledby="today-h">
            {latest ? (
              <>
                <h2 id="today-h" className="sh-date"><span className="sh-run">Today.</span> <time dateTime={latest.date}>{formatDate(latest.date)}</time></h2>
                {latest.body.map((p, i) => <p key={i} className="sh-lead">{p}</p>)}
                {notes.length > 1 && (
                  <div className="sh-earlier">
                    <h3 className="sh-label">Earlier letters</h3>
                    <ul>
                      {notes.slice(1).map((n, k) => {
                        const i = k + 1;
                        const on = open === i;
                        return (
                          <li key={n.date}>
                            <button type="button" aria-expanded={on} aria-controls={`note-${n.date}`} onClick={() => pick(on ? 0 : i)}>
                              <time dateTime={n.date}>{formatDate(n.date)}</time>
                              <span>{on ? 'Fold it away' : 'Unfold'}</span>
                            </button>
                            <div id={`note-${n.date}`} hidden={!on}>{n.body.map((p, j) => <p key={j}>{p}</p>)}</div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <>
                <h2 id="today-h" className="sh-date"><span className="sh-run">Today.</span> {loaded ? 'Right now' : 'The latest'}</h2>
                <p className="sh-lead">{NOW.status}</p>
              </>
            )}
          </section>

          <section className="sh-sec sh-github" id="github" data-scene="github" aria-labelledby="github-h">
            <header className="sh-head">
              <h2 id="github-h">Live from <span className="sh-run">GitHub</span></h2>
              <p className="sh-label">{gh.live && gh.commitsThisMonth ? `${gh.commitsThisMonth} commits this month` : 'Off the roll'}</p>
            </header>
            {gh.activity.length > 0 && (
              <ol className="sh-commits">
                {gh.activity.slice(0, 6).map((a) => (
                  <li key={a.href + a.at}>
                    <Out href={a.href}>{a.message}</Out>
                    <span>{a.repo}, {ago(a.at)}</span>
                  </li>
                ))}
              </ol>
            )}
            <ul className="sh-repos">
              {gh.repos.slice(0, 6).map((r) => (
                <li key={r.name}>
                  <Out href={r.href}>{r.name}</Out>
                  {r.description && <p>{r.description}</p>}
                  {r.language && <span>{r.language}</span>}
                </li>
              ))}
            </ul>
            <Out className="sh-go" href={GITHUB.href}>{host(GITHUB.href)}</Out>
          </section>

          <section className="sh-sec sh-now" id="now" data-scene="now" aria-labelledby="now-h">
            <h2 className="sh-label" id="now-h">Now</h2>
            <p className="sh-status">{NOW.status}</p>
            <div className="sh-pair">
              <article>
                <h3>{NOW.reading.title}</h3>
                <p>{NOW.reading.body}</p>
                <ul className="sh-shelves">{NOW.reading.shelves.map((s) => <li key={s}>{s}</li>)}</ul>
              </article>
              <article>
                <h3>{NOW.club.title}</h3>
                <p>{NOW.club.body}</p>
              </article>
            </div>
          </section>

          <section className="sh-sec sh-record" id="record" data-scene="record" aria-labelledby="record-h">
            <Head id="record" label="Record" title="On paper" />
            <ol className="sh-honors">
              {HONORS.map((h) => <li key={h.what}><strong>{h.what}</strong><span>{h.detail}</span></li>)}
            </ol>
            <div className="sh-certs">
              <h3 className="sh-label">The two certificates</h3>
              {AWARDS.map((a) => (
                <Out key={a.site} href={a.href}>
                  <img src={BASE + a.img} alt={`Certificate: ${a.site}`} loading="lazy" width="720" height="1018" />
                  <strong>{a.site}</strong>
                  <span>{a.note}</span>
                </Out>
              ))}
            </div>
          </section>

          <section className="sh-sec sh-off" id="off" data-scene="off" aria-labelledby="off-h">
            <Head id="off" label="Off the record" title="Crumpled, then kept" />
            <div className="sh-quad">
              <div><h3 className="sh-label">Likes</h3><ul>{LIKES.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div><h3 className="sh-label">Dislikes</h3><ul>{DISLIKES.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div><h3 className="sh-label">Favourites</h3><ul>{FAVOURITES.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div><h3 className="sh-label">Courses</h3><ul>{COURSES.map((c) => <li key={c.title}><strong>{c.provider}, {c.title}</strong> {c.note}</li>)}</ul></div>
            </div>
          </section>

          <section className="sh-sec sh-contact" id="contact" data-scene="contact" aria-labelledby="contact-h">
            <h2 className="sh-label" id="contact-h">Contact</h2>
            <Out className="sh-mail" href={LINKS[0].href!}>{LINKS[0].value}</Out>
            <dl className="sh-ways">
              {LINKS.slice(1).map((l) => (
                <div key={l.label}>
                  <dt>{l.label}</dt>
                  <dd>{l.href ? <Out href={l.href}>{l.value}</Out> : l.value}</dd>
                </div>
              ))}
            </dl>
            <p className="sh-end">That is the whole pile.</p>
          </section>
        </div>

        {webgl && (
          <div
            className={`sh-stage${turned ? ' is-turned' : ''}`}
            ref={box}
            aria-hidden="true"
            onPointerDown={(e) => {
              if (stage.scene !== 'name') return;
              drag.current = { x: e.clientX, y: e.clientY, from: stage.peel };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              if (!d) return;
              const along = ((d.x - e.clientX) * (stage.turned ? -1 : 1) + (d.y - e.clientY)) / Math.SQRT2;
              stage.peel = clamp(d.from + along / (e.currentTarget.clientWidth * 0.5), 0.04, 0.97);
            }}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') stage.over = true; }}
            onPointerLeave={() => { stage.over = false; }}
            onPointerUp={release}
            onPointerCancel={release}
          >
            {fonts && <Suspense fallback={null}><Stage phone={phone} letter={letter} slip={slip} awake={awake} /></Suspense>}
          </div>
        )}
      </main>

      <footer className="sh-foot">
        <p>Draft 101 of the portfolio. Not the live site.</p>
        <p>Paper by Paperlab, Noor Mtir, Apache-2.0.</p>
        <a href="#top">Back to the first sheet</a>
      </footer>
    </div>
  );
}
