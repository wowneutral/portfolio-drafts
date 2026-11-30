import { useEffect, useRef, useState } from 'react';
import '@fontsource-variable/big-shoulders-display';
import '@fontsource-variable/instrument-sans';
import './noir.css';
import {
  AWARDS, CHAPTERS, COURSES, DEBATE, DISLIKES, FAVOURITES, GITHUB, HONORS, LIKES, LINKS, NOW, PERSON, RESEARCH, WORK,
} from '@/content';
import { useVersion } from '@/lib/version';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { still, coarse, isPhone } from '@/lib/utils';
import { mount, type Stage } from './engine/main.js';

// ---- The scene: the master's stage, relit as a black room. ----
const SCENE = {
  look: 'noir', // the base's own Look preset (engine/modules/defaults.js)
  feel: 'stiff', // letters stand dead still until hit
  restFeel: 'stiff',
  linger: 2600,
  ground: null, // keep the Look's own black sky and ground
  font: 'bsd900.woff', // Big Shoulders Display at weight 900, in public/noir/
  env: 'spruit_sunrise_2k.hdr.jpg', // read from the master's folder
  camera: [-1.15, -0.372, 4.432] as [number, number, number],
  rest: [-0.82, 0.36, 0.9] as [number, number, number], // the light waits on the T of TWO
  restBand: [-0.1, 0.5, 1.6] as [number, number, number],
  fill: [0.86, 0.6] as [number, number], // edge to edge, nothing cut
  maxScale: 3,
  // Noir values from the base's own sliders: the key almost out so the carried light does the work,
  // bloom kept at the Look's noir value or lower.
  stage: { keyIntensity: 0.25, skyIntensity: 0.25, bloom: 0.1, chromatic: 0, vignette: 0.8, cursorLightIntensity: 11, cursorLightRange: 4.2 },
  endKey: 2.4, // the low steady key the ending comes up to
};
const BASE = import.meta.env.BASE_URL;
const SHOT_H: Record<string, number> = { mitez: 660, skeptical: 660, lastseen: 670, lastsearch: 692, spread: 660, rogue: 662, jarvis: 852, drafts: 766 };
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const up = (s: string) => s.toUpperCase();
const NAME = `${up(PERSON.first)}|${up(PERSON.last)}`;
const TITLES = CHAPTERS[1].title.split(' ').slice(0, 2).join('|').toUpperCase(); // TWO|TITLES
const CHAMP = up(DEBATE.wins[0].title);
const WIN_WORDS = DEBATE.wins.map((w) => `${CHAMP}|${up(w.event.split(' ')[0])}`); // CHAMPION|NOVICE, CHAMPION|OPEN
const TEAM = up(DEBATE.team.name);
const DEBATER = up(PERSON.short[0]).replace('.', '');
const SENSE = up(RESEARCH[0].short.split(' ').pop()!); // from the paper's title
const SHIPPED = up(CHAPTERS[4].title);

const out = { target: '_blank', rel: 'noreferrer' } as const;
const host = (href: string) => href.replace(/^https?:\/\//, '').replace(/\/$/, '');

let keyboard = false;

export default function Noir() {
  useVersion('noir', { anchorOffset: isPhone() && !still ? -Math.round(window.innerHeight * 0.46) : 0 });
  const gh = useGitHub();
  const { notes, loaded } = useNotes();
  const [mode, setMode] = useState<'flat' | 'loading' | 'live'>(still ? 'flat' : 'loading');
  const [open, setOpen] = useState(0);
  const flat = mode === 'flat';

  const root = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const engine = useRef<Stage | null>(null);
  const sync = useRef<() => void>(() => {});
  const commits = useRef(0);
  commits.current = gh.live ? Math.min(gh.activity.length, 5) : 0;

  const latest = notes[0];
  const day = latest ? /^\d{4}-(\d{2})-(\d{2})/.exec(latest.date) : null;
  const dateWord = day ? `${day[2]}|${MONTHS[+day[1] - 1]}` : SHIPPED;

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Tab') keyboard = true; };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  // The engine: the base, mounted once on the stage.
  useEffect(() => {
    if (flat || !holder.current) return;
    let dead = false;
    let stage: Stage | null = null;
    const [line1, line2 = ''] = TITLES.split('|');
    mount(holder.current, {
      assets: `${BASE}throw/`,
      font: `../noir/${SCENE.font}`,
      env: SCENE.env,
      look: SCENE.look,
      feel: SCENE.feel,
      restFeel: SCENE.restFeel,
      linger: SCENE.linger,
      quality: coarse || isPhone() ? 'low' : 'high',
      stage: SCENE.stage,
      ground: SCENE.ground,
      camera: SCENE.camera,
      rest: SCENE.rest,
      restBand: SCENE.restBand,
      fill: SCENE.fill,
      maxScale: SCENE.maxScale,
      attract: () => coarse || keyboard,
      endKey: SCENE.endKey,
      line1,
      line2,
      onReady: () => { if (!dead) setMode('live'); },
    }).then((s) => {
      if (dead) { s?.dispose(); return; }
      stage = s;
      engine.current = s;
      sync.current();
    }).catch(() => { if (!dead) setMode('flat'); });
    return () => { dead = true; stage?.dispose(); engine.current = null; };
  }, [flat]);

  // Scroll: the section crossing the middle of the column names the word on the stage.
  useEffect(() => {
    if (flat) return;
    const el = root.current!;
    const sections = [...el.querySelectorAll<HTMLElement>('[data-word]')];
    let raf = 0;
    let word = TITLES;
    let ended = false;
    let pulsed = false;
    const update = () => {
      raf = 0;
      const at = engine.current;
      if (!at) return;
      const phone = isPhone();
      const line = phone ? window.innerHeight * 0.72 : window.innerHeight * 0.5;
      let now = sections[0];
      for (const s of sections) if (s.getBoundingClientRect().top < line) now = s;
      const last = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY > last - 4) now = sections[sections.length - 1];
      const next = now.dataset.word!;
      if (next !== word) {
        word = next;
        const [a, b = ''] = next.split('|');
        at.setWords(a, b);
      }
      const end = now.dataset.end === '1';
      if (end !== ended) { ended = end; at.setEnd(end); }
      if (!pulsed && now.id === 'github' && commits.current) { pulsed = true; at.pulse(commits.current); }
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    sync.current = queue;
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    queue();
    return () => {
      cancelAnimationFrame(raf); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); sync.current = () => {};
    };
  }, [flat]);

  useEffect(() => { sync.current(); }, [dateWord, gh.live]);

  const paper = RESEARCH[0];
  const prayer = RESEARCH[1];

  return (
    <div className="v-noir" data-mode={mode} ref={root}>
      <a className="skip-x" href="#main">Skip to the page</a>

      <header className="mast">
        <h1 className="mast-name">{PERSON.name}</h1>
        <p className="mast-line">{PERSON.line}</p>
        <nav className="mast-nav" aria-label="Sections">
          <a href="#debate">Debate</a>
          <a href="#about">About</a>
          <a href="#research">Research</a>
          <a href="#work">Work</a>
          <a href="#github">GitHub</a>
          <a href="#today">Today</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <div className="stage" aria-hidden="true">
        <div className="stage-view" ref={holder} />
        <div className="stage-flat">
          <span>{TITLES.split('|')[0]}</span>
          <span>{TITLES.split('|')[1]}</span>
        </div>
      </div>

      <main id="main" className="col">
        <section className="sec open" data-word={TITLES}>
          <p className="kicker">{CHAPTERS[1].label}</p>
          <h2 className="display">{CHAPTERS[1].title}</h2>
          <p className="lead">{CHAPTERS[1].body}</p>
          {!flat && <p className="hint">{coarse ? 'Tap the letters to shove them.' : 'Carry the light across the letters.'}</p>}
        </section>

        {DEBATE.wins.map((w, i) => (
          <section className="sec win" id={i === 0 ? 'debate' : undefined} data-word={WIN_WORDS[i]} key={w.where}>
            <p className="kicker">{w.title}, {w.when}</p>
            <h2 className="win-event">{w.event}</h2>
            <p className="win-where">{w.where}</p>
          </section>
        ))}

        <section className="sec next" data-word={TITLES}>
          <h2 className="kicker">Up next</h2>
          <ul className="next-list">
            {DEBATE.next.map((n) => (
              <li key={n.where}><span className="next-where">{n.where}</span><span className="next-event">{n.event}</span></li>
            ))}
          </ul>
          <p className="status">{NOW.status}</p>
        </section>

        <section className="sec team" id="skeptical" data-word={TEAM}>
          <p className="kicker">{DEBATE.team.role}</p>
          <h2 className="display">{DEBATE.team.name}</h2>
          <p className="lead">{DEBATE.team.line}</p>
          <p>{DEBATE.team.record}</p>
          <p><a className="link" href={DEBATE.team.href} {...out}>{host(DEBATE.team.href)}</a></p>
        </section>

        <section className="sec about" id="about" data-word={DEBATER}>
          <h2 className="kicker">About</h2>
          <p className="lead">{PERSON.about[0]}</p>
          <p>{PERSON.about[1]}</p>
          <p className="aside">{PERSON.aside}</p>
        </section>

        <section className="sec record" id="record" data-word={DEBATER}>
          <h2 className="kicker">The record</h2>
          <ol className="bill">
            {HONORS.map((h, i) => (
              <li key={h.what} className={i < 2 ? 'bill-top' : undefined}><span className="bill-what">{h.what}</span><span className="bill-detail">{h.detail}</span></li>
            ))}
          </ol>
          <ul className="prints">
            {AWARDS.map((a) => (
              <li key={a.site}>
                <a href={a.href} {...out}>
                  <img src={BASE + a.img} alt={`Certificate: ${a.site}`} width={720} height={1018} loading="lazy" />
                  <span className="print-name">{a.site}</span>
                  <span className="print-note">{a.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="sec research" id="research" data-word={SENSE}>
          <p className="kicker">{paper.status}, {paper.pages} pages</p>
          <h2 className="paper-title">{paper.title}</h2>
          <p className="lead">{paper.abstract}</p>
          <figure className="epigraph">
            <blockquote>{paper.epigraph!.text}</blockquote>
            <figcaption>{paper.epigraph!.source}</figcaption>
          </figure>
          <p className="keys">{paper.keywords!.join(' / ')}</p>
          <ul className="paper-links">
            {paper.links.map((l) => (
              <li key={l.label}><a href={l.href} {...out}>{l.label}</a></li>
            ))}
          </ul>
          <div className="prayer">
            <h3 className="minor">{prayer.short}</h3>
            <p className="sub">{prayer.title}. {prayer.status}.</p>
            <p>{prayer.abstract}</p>
          </div>
        </section>

        <section className="sec now" id="now" data-word={SENSE}>
          <h2 className="kicker">Now</h2>
          <h3 className="minor">{NOW.reading.title}</h3>
          <p>{NOW.reading.body}</p>
          <ul className="shelves">{NOW.reading.shelves.map((s) => <li key={s}>{s}</li>)}</ul>
          <h3 className="minor">{NOW.club.title}</h3>
          <p>{NOW.club.body}</p>
        </section>

        <section className="sec work" id="work" data-word={SHIPPED}>
          <p className="kicker">{CHAPTERS[4].label}</p>
          <h2 className="display">{CHAPTERS[4].title}</h2>
          <p className="lead">{CHAPTERS[4].body}</p>
          <ul className="strips">
            {WORK.map((w, i) => (
              <li key={w.slug} className={i === open ? 'strip on' : 'strip'}>
                <button type="button" aria-label={`${w.name}, ${w.kind}`} aria-expanded={i === open} aria-controls={`piece-${w.slug}`} onClick={() => setOpen(i)} onFocus={() => setOpen(i)} onMouseEnter={() => !coarse && setOpen(i)}>
                  <img src={BASE + w.img} alt="" width={1200} height={SHOT_H[w.slug]} loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
          {WORK.map((w, i) => (
            <div className="piece" id={`piece-${w.slug}`} key={w.slug} hidden={i !== open}>
              <p className="kicker">{w.n} {w.kind}</p>
              <h3 className="piece-name">{w.name}</h3>
              <p>{w.line}</p>
              <p className="piece-stack">{w.stack}</p>
              {w.href ? <p><a className="link" href={w.href} {...out}>{host(w.href)}</a></p> : null}
            </div>
          ))}
        </section>

        <section className="sec github" id="github" data-word={SHIPPED}>
          <h2 className="kicker">Live from GitHub</h2>
          {gh.commitsThisMonth != null && <p className="gh-count"><span className="fig">{gh.commitsThisMonth}</span> commits this month</p>}
          {gh.activity.length > 0 && (
            <ol className="commits">
              {gh.activity.slice(0, 5).map((c) => (
                <li key={c.href}>
                  <a href={c.href} {...out}>{c.message}</a>
                  <span className="fig">{c.repo}, {ago(c.at)}</span>
                </li>
              ))}
            </ol>
          )}
          <ul className="repos">
            {gh.repos.slice(0, 6).map((r) => (
              <li key={r.name}>
                <a className="repo-name" href={r.href} {...out}>{r.name}</a>
                {r.description && <p>{r.description}</p>}
                {r.language && <p className="repo-lang">{r.language}</p>}
              </li>
            ))}
          </ul>
          <p><a className="link" href={GITHUB.href} {...out}>{host(GITHUB.href)}</a></p>
        </section>

        <section className="sec today" id="today" data-word={dateWord}>
          <h2 className="kicker">Today</h2>
          {latest ? (
            <article className="note">
              <p className="note-date"><time dateTime={latest.date}>{formatDate(latest.date)}</time></p>
              {latest.body.map((p, i) => <p className={i ? undefined : 'lead'} key={i}>{p}</p>)}
            </article>
          ) : (
            <article className="note">
              <p className="note-date">{loaded ? 'No note yet' : 'Today'}</p>
              <p className="lead">{NOW.status}</p>
            </article>
          )}
          {notes.length > 1 && (
            <details className="earlier">
              <summary>Earlier notes ({notes.length - 1})</summary>
              <ol>
                {notes.slice(1).map((n) => (
                  <li key={n.date}>
                    <time dateTime={n.date}>{formatDate(n.date, { day: 'numeric', month: 'long' })}</time>
                    {n.body.map((p, i) => <p key={i}>{p}</p>)}
                  </li>
                ))}
              </ol>
            </details>
          )}
        </section>

        <section className="sec off" id="off" data-word={dateWord}>
          <h2 className="kicker">Off the record</h2>
          <h3 className="minor">Likes</h3>
          <p className="run">{LIKES.join('. ')}.</p>
          <h3 className="minor">Dislikes</h3>
          <p className="run">{DISLIKES.join('. ')}.</p>
          <h3 className="minor">Favourites</h3>
          <p className="run">{FAVOURITES.join(' ')}</p>
          <h3 className="minor">Courses</h3>
          <ul className="courses">{COURSES.map((c) => <li key={c.title}><span>{c.provider}, {c.title}</span> {c.note}</li>)}</ul>
        </section>

        <section className="sec contact" id="contact" data-word={NAME} data-end="1">
          <h2 className="display end-name">{PERSON.name}</h2>
          <ul className="reach">
            {LINKS.map((l) => (
              <li key={l.label}>
                <span className="reach-label">{l.label}</span>
                {l.href ? <a href={l.href} {...(l.href.startsWith('mailto:') ? {} : out)}>{l.value}</a> : <span className="reach-value">{l.value}</span>}
              </li>
            ))}
          </ul>
          <footer className="colophon">
            <p>Draft 107 of the portfolio. Not the live site.</p>
            <p>Letters after threejs-conf by Jaume Sanchez, MIT. Light: Poly Haven, CC0.</p>
          </footer>
        </section>
      </main>
    </div>
  );
}
