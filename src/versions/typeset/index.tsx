// Draft 146, The typeset. Seam after Codrops SeamTransitions (MIT): its Typeset
// seam turns the lower edge of his red name poster into rows of type that settle
// into the opening of his paper, and once more before the ending.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import { AWARDS, CHAPTERS, COURSES, DEBATE, DISLIKES, FAVOURITES, GITHUB, HONORS, LIKES, LINKS, NOW, PERSON, RESEARCH, WORK } from '@/content';
import { useVersion } from '@/lib/version';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { gsap, ScrollTrigger } from '@/lib/scroll';
import { still } from '@/lib/utils';
import { createSeam, drawPoster } from './seam';
import typeset, { fonts } from './typesetSeam';
import './typeset.css';

const PAPER = RESEARCH[0] as (typeof RESEARCH)[0] & { keywords: string[]; ladders: { who: string; when: string; where: string }[]; epigraph: { text: string; source: string }; pages: number; doi: string };
const WESSO = RESEARCH[1];
const BASE = import.meta.env.BASE_URL;
const host = (href: string) => href.replace(/^https?:\/\//, '').replace(/\/$/, '');

// The scene: which band each seam opens from, what it sets, and how big the
// poster type may get (share of the band's height the type may fill).
const SCENE = {
  seams: [
    { hero: 'ts-hero', words: PAPER.abstract },
    { hero: 'ts-crest', words: `${DEBATE.team.line} ${DEBATE.team.record}` },
  ],
  nameShare: 0.56,
  crestShare: 0.5,
};

// Fit a poster's lines to the band's width, no taller than `share` of it.
function fit(el: HTMLElement | null, share: number) {
  if (!el) return;
  const band = el.closest('section') as HTMLElement;
  const lines = [...el.querySelectorAll<HTMLElement>('[data-poster-line]')];
  el.style.fontSize = '100px';
  const wide = Math.max(...lines.map((l) => l.getBoundingClientRect().width));
  const avail = el.getBoundingClientRect().width;
  const lh = parseFloat(getComputedStyle(el).lineHeight) / 100 || 0.86;
  const byWidth = (100 * avail) / wide;
  const byHeight = (band.clientHeight * share) / (lines.length * lh);
  el.style.fontSize = `${Math.floor(Math.min(byWidth, byHeight) * 0.995)}px`;
}

// The closing band's top edge: rows of the abstract, settled, thinning upward.
const SETTLED = (() => {
  const text = PAPER.abstract.toUpperCase().replace(/[’‘]/g, "'");
  const hash = (i: number) => {
    const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  return [0.25, 0.55, 0.85].map((keep, r) =>
    [...text.slice(r * 64, r * 64 + 160)].map((c, i) => (hash(i + r * 999) < keep ? c : ' ')).join(''),
  );
})();

function Band({ tone, label, id, children, className = '' }: { tone: 'red' | 'ink'; label: string; id: string; children: React.ReactNode; className?: string }) {
  return (
    <header className={`ts-band ts-band--${tone} ${className}`}>
      <p className="ts-band__label">{label}</p>
      <h2 className="ts-band__title" id={id}>{children}</h2>
    </header>
  );
}

export default function Typeset() {
  useVersion('typeset');
  const gh = useGitHub();
  const { notes, loaded } = useNotes();
  const root = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const crest = useRef<HTMLHeadingElement>(null);
  const [open, setOpen] = useState(false);

  // The poster type, fitted before anything measures it.
  useLayoutEffect(() => {
    const go = () => {
      fit(name.current, SCENE.nameShare);
      fit(crest.current, SCENE.crestShare);
    };
    go();
    document.fonts.ready.then(go);
    addEventListener('resize', go);
    return () => removeEventListener('resize', go);
  }, []);

  // The two seams, once the fonts they draw in are in.
  useEffect(() => {
    const page = root.current!;
    let dead = false;
    const stops: (() => void)[] = [];
    const cue = gsap.to(page.querySelector('.ts-hero__scroll'), {
      autoAlpha: 0,
      ease: 'none',
      scrollTrigger: { trigger: page.querySelector('.ts-hero'), start: 'top top', end: '+=30', scrub: true },
    });
    if (!still) {
      document.fonts.ready
        .then(() => Promise.all(fonts.map((f) => document.fonts.load(f))))
        .then(() => {
          if (dead) return;
          const vars = getComputedStyle(page);
          SCENE.seams.forEach(({ hero: cls, words }) => {
            const hero = page.querySelector<HTMLElement>(`.${cls}`)!;
            const fold = hero.parentElement!;
            const el = fold.querySelector<HTMLElement>('.ts-seam')!;
            const next = fold.nextElementSibling as HTMLElement;
            const canvas = document.createElement('canvas');
            const look = getComputedStyle(hero);
            const draw = () => drawPoster(canvas, hero, look.backgroundColor, look.color);
            draw();
            addEventListener('resize', draw);
            stops.push(() => removeEventListener('resize', draw));
            const seam = createSeam({
              el,
              hero,
              img: canvas,
              texts: () => [...hero.querySelectorAll('[data-text]')],
              first: () => next.querySelector('[data-first]') ?? next,
              paper: vars.getPropertyValue('--paper').trim(),
              ink: vars.getPropertyValue('--ink').trim(),
            });
            try {
              stops.push(typeset(seam, words));
            } catch {
              seam.stop(); // no WebGL 2: the edge stays straight
            }
          });
          ScrollTrigger.refresh();
        });
    }
    return () => {
      dead = true;
      cue.scrollTrigger?.kill();
      cue.kill();
      stops.forEach((s) => s());
    };
  }, []);

  const [latest, ...earlier] = notes;
  const [question, ...restAbstract] = PAPER.abstract.split('? ');

  return (
    <div className="v-typeset" ref={root}>
      <a className="skip-x" href="#main">Skip to the page</a>
      <main id="main">
        {/* The first fold: the poster, and the seam on its lower edge. */}
        <div className="ts-fold">
          <section className="ts-hero" aria-labelledby="ts-name">
            <p className="ts-hero__note" data-text>{PERSON.line}</p>
            <h1 className="ts-hero__name" id="ts-name" ref={name} data-text>
              <span data-poster-line>{PERSON.first}</span>
              <span data-poster-line>{PERSON.last}</span>
            </h1>
            <p className="ts-hero__scroll" aria-hidden="true">Scroll</p>
          </section>
          <div className="ts-seam" aria-hidden="true" />
        </div>

        {/* Where the seam settles: the paper's abstract, set. */}
        <section className="ts-next ts-research" id="research" aria-labelledby="research-h">
          <div className="ts-intro">
            <h2 className="ts-label" id="research-h">Research</h2>
            <p className="ts-abstract" data-first>
              <span className="ts-red">{question}?</span> {restAbstract.join('? ')}
            </p>
          </div>
          <div className="ts-paper">
            <h3 className="ts-paper__title">{PAPER.title}</h3>
            <p className="ts-paper__status">{PAPER.status}, {PAPER.pages} pages. DOI {PAPER.doi}</p>
            <p className="ts-paper__keys"><span className="ts-mono-label">Keywords</span> {PAPER.keywords.join(' / ')}</p>
            <ul className="ts-paper__links">
              {PAPER.links.map((l) => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>
          <ol className="ts-ladders" aria-label="The three ladders the paper traces">
            {PAPER.ladders.map((l) => (
              <li key={l.who}>
                <p className="ts-ladders__when">{l.when}</p>
                <p className="ts-ladders__who">{l.who}</p>
                <p className="ts-ladders__where">{l.where}</p>
              </li>
            ))}
          </ol>
          <figure className="ts-epigraph">
            <blockquote>{PAPER.epigraph.text}</blockquote>
            <figcaption>{PAPER.epigraph.source}</figcaption>
          </figure>
          <article className="ts-wesso" aria-labelledby="wesso-h">
            <h3 id="wesso-h">{WESSO.title}</h3>
            <p className="ts-mono-label">{WESSO.status}</p>
            <p>{WESSO.abstract}</p>
          </article>
        </section>

        {/* About */}
        <section className="ts-chapter" id="about" aria-labelledby="about-h">
          <Band tone="ink" label="About" id="about-h">
            {PERSON.short.map((s) => (
              <span key={s} className="ts-line">{s}</span>
            ))}
          </Band>
          <div className="ts-spread ts-about">
            {PERSON.about.map((p, i) => (
              <p key={i} className={i === 0 ? 'ts-about__a' : 'ts-about__b'}>{p}</p>
            ))}
            <p className="ts-about__aside">{PERSON.aside}</p>
          </div>
        </section>

        {/* Debate: the two titles at poster size */}
        <section className="ts-chapter" id="debate" aria-labelledby="debate-h">
          <header className="ts-band ts-band--red ts-wins">
            <p className="ts-band__label">Debate</p>
            <h2 className="sr-only-x" id="debate-h">{CHAPTERS[1].title}</h2>
            {DEBATE.wins.map((w) => (
              <div className="ts-win" key={w.where}>
                <p className="ts-win__title">{w.title}</p>
                <p className="ts-win__event">{w.event}</p>
                <p className="ts-win__where">{w.where}, {w.when}</p>
              </div>
            ))}
          </header>
          <div className="ts-spread ts-next-up">
            <p className="ts-next-up__body">{CHAPTERS[1].body}</p>
            <div className="ts-next-up__list">
              <h3 className="ts-mono-label">Up next</h3>
              <ul>
                {DEBATE.next.map((n) => (
                  <li key={n.where}><span className="ts-next-up__where">{n.where}</span> <span className="ts-next-up__event">{n.event}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Work: eight plates */}
        <section className="ts-chapter" id="work" aria-labelledby="work-h">
          <Band tone="ink" label="Work" id="work-h">{CHAPTERS[4].title}</Band>
          <p className="ts-spread ts-lede">{CHAPTERS[4].body}</p>
          <ol className="ts-plates">
            {WORK.map((w, i) => (
              <li key={w.slug} className={`ts-plate ${i % 2 ? 'ts-plate--narrow' : 'ts-plate--wide'}`}>
                {w.href ? (
                  <a className="ts-plate__img" href={w.href} tabIndex={-1} aria-hidden="true">
                    <img src={BASE + w.img} alt="" loading="lazy" width={1200} height={750} />
                  </a>
                ) : (
                  <div className="ts-plate__img"><img src={BASE + w.img} alt={`${w.name}, a screenshot`} loading="lazy" width={1200} height={750} /></div>
                )}
                <div className="ts-plate__text">
                  <p className="ts-mono-label">{w.kind}</p>
                  <h3 className="ts-plate__name">{w.name}</h3>
                  <p className="ts-plate__line">{w.line}</p>
                  <p className="ts-plate__stack">{w.stack}</p>
                  {w.href && <a className="ts-link" href={w.href}>{host(w.href)}</a>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Today */}
        <section className="ts-chapter" id="today" aria-labelledby="today-h">
          <header className="ts-band ts-band--red ts-today-band">
            <p className="ts-band__label">Today</p>
            <h2 className="ts-band__title ts-date" id="today-h">
              {latest ? formatDate(latest.date, { day: 'numeric', month: 'long' }) : 'Today'}
            </h2>
            {latest && <p className="ts-today-band__year">{`${formatDate(latest.date, { weekday: 'long' })}, ${formatDate(latest.date, { year: 'numeric' })}`}</p>}
          </header>
          <div className="ts-spread ts-note" aria-live="polite">
            {latest ? (
              <>
                <p className="ts-mono-label">The note, {formatDate(latest.date)}</p>
                {latest.body.map((p, i) => <p key={i} className="ts-note__p">{p}</p>)}
              </>
            ) : (
              <p className="ts-note__p ts-note__wait">{loaded ? 'The next note lands here.' : 'Setting today’s note.'}</p>
            )}
          </div>
          {earlier.length > 0 && (
            <div className="ts-spread ts-earlier">
              <button className="ts-earlier__toggle" aria-expanded={open} aria-controls="ts-earlier-list" onClick={() => setOpen((o) => !o)}>
                {open ? 'Close the earlier notes' : `Earlier notes, ${earlier.length}`}
              </button>
              <ol id="ts-earlier-list" className="ts-earlier__list" hidden={!open}>
                {earlier.map((n) => (
                  <li key={n.date}>
                    <p className="ts-earlier__date">{formatDate(n.date)}</p>
                    <div>{n.body.map((p, i) => <p key={i}>{p}</p>)}</div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>

        {/* Live from GitHub: rows of mono type, like the seam's once settled */}
        <section className="ts-chapter ts-gh" id="github" aria-labelledby="gh-h">
          <div className="ts-gh__head">
            <h2 id="gh-h" className="ts-gh__title">Live from GitHub</h2>
            <a className="ts-link ts-gh__user" href={GITHUB.href}>github.com/{GITHUB.user}</a>
          </div>
          {gh.activity.length > 0 && (
            <>
              <h3 className="ts-mono-label ts-gh__sub">Latest commits</h3>
              <ol className="ts-rows">
                {gh.activity.slice(0, 8).map((a) => (
                  <li key={a.href}>
                    <a href={a.href}>
                      <span className="ts-rows__msg">{a.message}</span>
                      <span className="ts-rows__repo">{a.repo}</span>
                      <span className="ts-rows__ago">{ago(a.at)}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </>
          )}
          <h3 className="ts-mono-label ts-gh__sub">Repositories</h3>
          <ul className="ts-repos">
            {gh.repos.slice(0, 6).map((r) => (
              <li key={r.name}>
                <a href={r.href}>
                  <span className="ts-repos__name">{r.name}</span>
                  <span className="ts-repos__desc">{r.description ?? ''}</span>
                  <span className="ts-repos__lang">{r.language ?? ''}{r.pushedAt ? `, pushed ${ago(r.pushedAt)}` : ''}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Record: the honours set as one paragraph, the two certificates */}
        <section className="ts-chapter ts-record" id="record" aria-labelledby="record-h">
          <h2 className="ts-label" id="record-h">Record</h2>
          <p className="ts-honours">
            {HONORS.map((h, i) => (
              <span key={h.what}>
                <strong>{h.what}</strong> {h.detail}{i < HONORS.length - 1 && <span className="ts-red" aria-hidden="true"> / </span>}
              </span>
            ))}
          </p>
          <ul className="ts-certs">
            {AWARDS.map((a) => (
              <li key={a.site}>
                <a href={a.href}>
                  <img src={BASE + a.img} alt={`Certificate: ${a.site}, ${a.note}`} loading="lazy" width={800} height={1130} />
                  <span className="ts-certs__site">{a.site}</span>
                  <span className="ts-certs__note">{a.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Now */}
        <section className="ts-chapter ts-now" id="now" aria-labelledby="now-h">
          <h2 className="ts-label" id="now-h">Now</h2>
          <p className="ts-now__status">{NOW.status}</p>
          <div className="ts-now__cols">
            <div>
              <h3>{NOW.reading.title}</h3>
              <p>{NOW.reading.body}</p>
              <p className="ts-mono-label">{NOW.reading.shelves.join(' / ')}</p>
            </div>
            <div>
              <h3>{NOW.club.title}</h3>
              <p>{NOW.club.body}</p>
            </div>
          </div>
        </section>

        {/* Off the record */}
        <section className="ts-chapter ts-off" id="off" aria-labelledby="off-h">
          <h2 className="ts-label" id="off-h">Off the record</h2>
          <div className="ts-off__grid">
            <p><strong>Likes</strong> {LIKES.join('; ')}.</p>
            <p><strong>Dislikes</strong> {DISLIKES.join('; ')}.</p>
            <p><strong>Favourites</strong> {FAVOURITES.join('; ')}</p>
            <p><strong>Courses</strong> {COURSES.map((c) => `${c.provider} ${c.title}, ${c.note}`).join(' ')}</p>
          </div>
        </section>

        {/* The set piece: the second seam, SKEPTICAL into the team's own line */}
        <div className="ts-fold ts-fold--crest">
          <section className="ts-crest" aria-labelledby="crest-h">
            <p className="ts-crest__role" data-text>{DEBATE.team.role}</p>
            <h2 className="ts-crest__name" id="crest-h" data-text ref={crest}>
              <span data-poster-line>{DEBATE.team.name}</span>
            </h2>
          </section>
          <div className="ts-seam" aria-hidden="true" />
        </div>
        <section className="ts-next ts-team" aria-label="Skeptical, the team">
          <p className="ts-team__line" data-first>{DEBATE.team.line}</p>
          <p className="ts-team__record">{DEBATE.team.record}</p>
          <p className="ts-team__links">
            <a className="ts-link" href={DEBATE.team.href}>{host(DEBATE.team.href)}</a>
            <a className="ts-link" href={DEBATE.team.github}>{host(DEBATE.team.github)}</a>
          </p>
        </section>
      </main>

      {/* The ending: the last red band, its top edge still in settled type */}
      <footer className="ts-end" id="contact">
        <div className="ts-end__rows" aria-hidden="true">
          {SETTLED.map((r, i) => <p key={i}>{r}</p>)}
        </div>
        <div className="ts-end__band">
          <p className="ts-end__name">{PERSON.name}</p>
          <h2 className="ts-end__title">Contact</h2>
          <ul className="ts-end__links">
            {LINKS.map((l) => (
              <li key={l.label}>
                <span className="ts-end__label">{l.label}</span>
                {l.href ? <a href={l.href}>{l.value}</a> : <span className="ts-end__value">{l.value}</span>}
              </li>
            ))}
          </ul>
          <div className="ts-colophon">
            <p>Draft 146 of the portfolio. Not the live site.</p>
            <p>Seam after Codrops SeamTransitions, MIT. Set in Archivo and IBM Plex Mono.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
