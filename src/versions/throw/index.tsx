import { useEffect, useRef, useState } from 'react';
import '@fontsource/anton/400.css';
import '@fontsource-variable/hanken-grotesk/index.css';
import './throw.css';
import {
  AWARDS, CHAPTERS, COURSES, DEBATE, DISLIKES, FAVOURITES, GITHUB, HONORS, LIKES, LINKS, NOW, PERSON, RESEARCH, WORK,
} from '@/content';
import { useVersion } from '@/lib/version';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { still, coarse, isPhone } from '@/lib/utils';
import { mount, type Stage } from './engine/main.js';

// ---- The scene: everything a variation changes about the stage is in this block. ----
const SCENE = {
  look: 'clay', // a Look preset from engine/modules/defaults.js
  feel: 'settled', // the Feel while someone is playing with the letters
  restFeel: 'stiff', // the Feel once they are left alone, so the word stands and reads
  linger: 2600, // ms after the last touch before the letters come to rest
  endFeel: 'stiff', // the Feel at the closing section, where the name stands still whatever you do
  ground: '#e9e2d4', // the stage ground; null keeps the Look's own sky and ground
  font: 'anton.woff', // in public/throw/, read with opentype.js
  env: 'spruit_sunrise_2k.hdr.jpg',
  camera: [-1.15, -0.372, 4.432] as [number, number, number], // the base's view from the same distance, turned a little more to the front so condensed letters do not cover each other
  rest: [-0.5, 0.12, 1.2] as [number, number, number], // where the light waits with no pointer on the stage: x, y in word units, z in front
  restBand: [-0.1, 0.5, 1.6] as [number, number, number], // while the stage is a band it waits out of sight under its lower edge: x in word widths, scene units below the edge, z in front
  fill: [0.7, 0.66] as [number, number], // share of the stage width and of its visible height a word may take
  open: 0.8, // the same share of the height on the first screen, before the stage becomes a band
  maxScale: 2.4,
  // The base's own sliders, set for a paper ground and a condensed face: nothing glows, no colour
  // fringe on the paper, the corners stay clean, the letters stay one clay and a little shallower
  // so each one reads. The pointer light keeps the Look's own reach.
  stage: { bloom: 0, vignette: 0, chromatic: 0.6, hueSpread: 0.035, depth: 0.45, cursorLightIntensity: 3 },
};
const BASE = import.meta.env.BASE_URL;
// Pixel heights of the 1200 wide screenshots in public/work, so the spread never jumps as they load.
const SHOT_H: Record<string, number> = { mitez: 660, skeptical: 660, lastseen: 670, lastsearch: 692, spread: 660, rogue: 662, jarvis: 852, drafts: 766 };
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const NAME = `${PERSON.first.toUpperCase()}|${PERSON.last.toUpperCase()}`;
const [DEBATER, RESEARCHER, BUILDER] = PERSON.short.map((w) => w.toUpperCase());
const TITLES = CHAPTERS[1].title.split(' ').slice(0, 2).join('|').toUpperCase();

const out = { target: '_blank', rel: 'noreferrer' } as const;
const host = (href: string) => href.replace(/^https?:\/\//, '').replace(/\/$/, '');

export default function Throw() {
  // Anchor links land with the section's first line just under the pinned band.
  useVersion('throw', { anchorOffset: still ? 0 : 48 - Math.round(window.innerHeight * (isPhone() ? 0.3 : 0.36)) });
  const gh = useGitHub();
  const { notes, loaded } = useNotes();
  const [mode, setMode] = useState<'flat' | 'loading' | 'live'>(still ? 'flat' : 'loading');
  const flat = mode === 'flat';

  const root = useRef<HTMLDivElement>(null);
  const stageEl = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const endEl = useRef<HTMLDivElement>(null);
  const engine = useRef<Stage | null>(null);
  const sync = useRef<() => void>(() => {});
  const commits = useRef(0);
  commits.current = gh.live ? Math.min(gh.activity.length, 5) : 0;

  const latest = notes[0];
  const day = latest ? /^\d{4}-(\d{2})-(\d{2})/.exec(latest.date) : null;
  const dateWord = day ? `${day[2]}|${MONTHS[+day[1] - 1]}` : BUILDER;

  // The engine: the base, mounted once on the stage.
  useEffect(() => {
    if (flat || !holder.current) return;
    let dead = false;
    let stage: Stage | null = null;
    const [line1, line2 = ''] = NAME.split('|');
    mount(holder.current, {
      assets: `${BASE}throw/`,
      font: SCENE.font,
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

  // Scroll: the stage slides up to a band and sticks; the section under the band names the word.
  useEffect(() => {
    if (flat) return;
    const el = root.current!;
    const stage = stageEl.current!;
    const sections = [...el.querySelectorAll<HTMLElement>('[data-word]')];
    let raf = 0;
    let word = NAME;
    let feel = SCENE.feel;
    let pulsed = false;
    let grown = -1;
    const update = () => {
      raf = 0;
      const css = getComputedStyle(el);
      const h = stage.offsetHeight;
      const band = (h * parseFloat(css.getPropertyValue('--band-vh'))) / parseFloat(css.getPropertyValue('--stage-vh'));
      // The ending: whatever height Contact and the colophon leave free, the band grows back into
      // over the last stretch of the page, so the name stands large again as the page stops.
      const endH = el.getBoundingClientRect().bottom - endEl.current!.getBoundingClientRect().top;
      const grow = Math.max(0, Math.round(Math.min(h, window.innerHeight - endH) - band));
      if (grow !== grown) { grown = grow; el.style.setProperty('--grow', `${grow}px`); }
      const last = document.documentElement.scrollHeight - window.innerHeight;
      const e = Math.min(Math.max(window.scrollY - (last - grow), 0), grow);
      stage.style.top = `${(band - h + e).toFixed(1)}px`;
      const y = Math.min(Math.max(window.scrollY, 0), h - band) - e;
      holder.current!.style.transform = `translate3d(0, ${(y / 2).toFixed(1)}px, 0)`;
      const at = engine.current;
      if (!at) return;
      const t = y / (h - band);
      at.setFrame(((h - y) / h) * (1 + (SCENE.open / SCENE.fill[1] - 1) * (1 - t)));
      const line = band + (window.innerHeight - band) * 0.5;
      let now = sections[0];
      for (const s of sections) if (s.getBoundingClientRect().top < line) now = s;
      const next = now.dataset.word!;
      if (next !== word) {
        word = next;
        const [a, b = ''] = next.split('|');
        at.setWords(a, b);
      }
      const nextFeel = now.dataset.feel ?? SCENE.feel;
      if (nextFeel !== feel) { feel = nextFeel; at.setFeel(feel); }
      if (!pulsed && now.id === 'github' && commits.current) { pulsed = true; at.pulse(commits.current); }
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    sync.current = queue;
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    queue();
    return () => {
      cancelAnimationFrame(raf); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); sync.current = () => {};
      el.style.removeProperty('--grow'); stage.style.top = '';
    };
  }, [flat]);

  // A new note changes the word on the Today section: let the stage know.
  useEffect(() => { sync.current(); }, [dateWord, gh.live]);

  const paper = RESEARCH[0];
  const prayer = RESEARCH[1];

  return (
    <div className="v-throw" data-mode={mode} ref={root}>
      <a className="skip-x" href="#main">Skip to the page</a>

      <header className="stage" ref={stageEl}>
        <div className="stage-view" ref={holder} />
        <h1 className="stage-word"><span>{PERSON.first}</span> <span>{PERSON.last}</span></h1>
      </header>

      <main id="main">
        <section className="sec intro" data-word={NAME}>
          <p className="intro-line">{PERSON.line}</p>
          <div className="intro-side">
            {!flat && <p className="intro-hint">Hold, then let go.</p>}
            {!flat && <button type="button" className="throw-btn" onClick={() => engine.current?.throwAll()}>Throw the letters</button>}
            <nav className="intro-nav" aria-label="Sections">
              <a href="#about">About</a>
              <a href="#debate">Debate</a>
              <a href="#research">Research</a>
              <a href="#work">Work</a>
              <a href="#github">GitHub</a>
              <a href="#today">Today</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>
        </section>

        <section className="sec about" id="about" data-word={NAME}>
          <h2 className="word">About</h2>
          <p className="lead about-a">{PERSON.about[0]}</p>
          <p className="about-b">{PERSON.about[1]}</p>
          <p className="about-aside">{PERSON.aside}</p>
        </section>

        <section className="sec debate" id="debate" data-word={DEBATER}>
          <h2 className="word">{PERSON.short[0]}</h2>
          <p className="lead debate-lead">{CHAPTERS[1].body}</p>
          <div className="team">
            <h3 className="team-name">{DEBATE.team.name}</h3>
            <p className="team-role">{DEBATE.team.role}</p>
          </div>
          <div className="team-copy">
            <p>{DEBATE.team.line}</p>
            <p>{DEBATE.team.record}</p>
            <p><a className="link" href={DEBATE.team.href} {...out}>{host(DEBATE.team.href)}</a></p>
          </div>
        </section>

        <section className="sec titles" id="titles" data-word={TITLES}>
          <h2 className="word">{CHAPTERS[1].title}</h2>
          <ol className="wins">
            {DEBATE.wins.map((w) => (
              <li className="win" key={w.where}>
                <p className="win-title">{w.title}</p>
                <p className="win-meta">
                  <span className="win-event">{w.event}</span>
                  <span className="win-where">{w.where}</span>
                  <span className="win-when">{w.when}</span>
                </p>
              </li>
            ))}
          </ol>
          <div className="next">
            <h3 className="minor">Up next</h3>
            <ul className="next-list">
              {DEBATE.next.map((n) => (
                <li key={n.where}><span className="next-where">{n.where}</span><span className="next-event">{n.event}</span></li>
              ))}
            </ul>
          </div>
          <div className="record">
            <h3 className="minor">The record</h3>
            <ul className="bill">
              {HONORS.map((h) => (
                <li key={h.what}><span className="bill-what">{h.what}</span> <span className="bill-detail">{h.detail}</span></li>
              ))}
            </ul>
          </div>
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

        <section className="sec research" id="research" data-word={RESEARCHER}>
          <h2 className="word">{PERSON.short[1]}</h2>
          <figure className="epigraph">
            <blockquote>{paper.epigraph!.text}</blockquote>
            <figcaption>{paper.epigraph!.source}</figcaption>
          </figure>
          <div className="paper">
            <p className="paper-status">{paper.status}, {paper.pages} pages</p>
            <h3 className="paper-title">{paper.title}</h3>
            <p className="paper-abstract">{paper.abstract}</p>
          </div>
          <div className="paper-side">
            <ul className="paper-links">
              {paper.links.map((l) => (
                <li key={l.label}><a href={l.href} {...out}>{l.label}</a></li>
              ))}
            </ul>
            <p className="paper-keys">{paper.keywords!.join(', ')}</p>
          </div>
          <div className="trio">
            <div>
              <h3 className="minor">{prayer.short}</h3>
              <p className="trio-sub">{prayer.title}. {prayer.status}.</p>
              <p>{prayer.abstract}</p>
            </div>
            <div>
              <h3 className="minor">{NOW.reading.title}</h3>
              <p>{NOW.reading.body}</p>
              <ul className="shelves">{NOW.reading.shelves.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div>
              <h3 className="minor">{NOW.club.title}</h3>
              <p>{NOW.club.body}</p>
            </div>
          </div>
        </section>

        <section className="sec work" id="work" data-word={BUILDER}>
          <h2 className="word">{PERSON.short[2]}</h2>
          <p className="lead work-lead">{CHAPTERS[4].body}</p>
          <ol className="spread">
            {WORK.map((w) => (
              <li className="piece" key={w.slug}>
                {w.href ? (
                  <a className="piece-shot" href={w.href} {...out} aria-label={`${w.name}: open the site`}>
                    <img src={BASE + w.img} alt={`Screenshot of ${w.name}`} width={1200} height={SHOT_H[w.slug]} loading="lazy" />
                  </a>
                ) : (
                  <div className="piece-shot"><img src={BASE + w.img} alt={`Screenshot of ${w.name}`} width={1200} height={SHOT_H[w.slug]} loading="lazy" /></div>
                )}
                <p className="piece-kind">{w.n} {w.kind}</p>
                <h3 className="piece-name">{w.name}</h3>
                <p className="piece-line">{w.line}</p>
                <p className="piece-stack">{w.stack}</p>
                {w.href && <p><a className="link" href={w.href} {...out}>{host(w.href)}</a></p>}
              </li>
            ))}
          </ol>
        </section>

        <section className="sec github" id="github" data-word={BUILDER}>
          <div className="gh-head">
            <h3 className="major">Live from GitHub</h3>
            <p><a className="link" href={GITHUB.href} {...out}>{host(GITHUB.href)}</a></p>
            {gh.commitsThisMonth != null && <p className="gh-count">{gh.commitsThisMonth} commits this month</p>}
          </div>
          {gh.activity.length > 0 && (
            <ol className="commits">
              {gh.activity.slice(0, 5).map((c) => (
                <li key={c.href}>
                  <a href={c.href} {...out}>{c.message}</a>
                  <span>{c.repo}, {ago(c.at)}</span>
                </li>
              ))}
            </ol>
          )}
          <ul className={gh.activity.length ? 'repos repos-live' : 'repos'}>
            {gh.repos.slice(0, 6).map((r) => (
              <li key={r.name}>
                <a className="repo-name" href={r.href} {...out}>{r.name}</a>
                {r.description && <p>{r.description}</p>}
                {r.language && <p className="repo-lang">{r.language}</p>}
              </li>
            ))}
          </ul>
        </section>

        <section className="sec today" id="today" data-word={dateWord}>
          <h2 className="word word-seen">Today</h2>
          {latest ? (
            <article className="note">
              <p className="note-date"><time dateTime={latest.date}>{formatDate(latest.date)}</time></p>
              {latest.body.map((p, i) => <p className={i ? 'note-more' : 'lead'} key={i}>{p}</p>)}
            </article>
          ) : (
            <article className="note">
              <p className="note-date">{loaded ? 'No note yet' : 'Today'}</p>
              <p className="lead">{NOW.status}</p>
            </article>
          )}
          <div className="today-side">
            {latest && <p className="status">{NOW.status}</p>}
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
          </div>
        </section>

        <section className="sec off" id="off" data-word={dateWord}>
          <h3 className="major">Off the record</h3>
          <div className="off-col">
            <h4 className="minor">Likes</h4>
            <ul>{LIKES.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="off-col">
            <h4 className="minor">Dislikes</h4>
            <ul>{DISLIKES.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="off-col">
            <h4 className="minor">Favourites</h4>
            <ul>{FAVOURITES.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="off-col">
            <h4 className="minor">Courses</h4>
            <ul>{COURSES.map((c) => <li key={c.title}>{c.provider}, {c.title}. {c.note}</li>)}</ul>
          </div>
        </section>

        <section className="sec contact" data-word={NAME} data-feel={SCENE.endFeel}>
          <h2 className="word">{PERSON.name}</h2>
          <div className="contact-in" id="contact" ref={endEl}>
          <h3 className="minor contact-head">Contact</h3>
          <ul className="reach">
            {LINKS.map((l) => (
              <li key={l.label}>
                <span className="reach-label">{l.label}</span>
                {l.href ? <a href={l.href} {...(l.href.startsWith('mailto:') ? {} : out)}>{l.value}</a> : <span className="reach-value">{l.value}</span>}
              </li>
            ))}
          </ul>
          </div>
        </section>
      </main>

      <footer className="colophon">
        <p>Draft 106 of the portfolio. Not the live site.</p>
        <p>Letters after threejs-conf by Jaume Sanchez, MIT. Light: Poly Haven, CC0.</p>
      </footer>
    </div>
  );
}
