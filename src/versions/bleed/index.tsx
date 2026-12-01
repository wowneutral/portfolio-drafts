// Draft 147, The bleed. Seam after Codrops SeamTransitions (MIT): its Ink Bleed
// seam lets the black poster of his paper's title creep down into a warm page
// set like a manuscript, and once more, from a black band, toward the epigraph.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import '@fontsource-variable/hanken-grotesk/wght.css';
import { AWARDS, CHAPTERS, COURSES, DEBATE, DISLIKES, FAVOURITES, GITHUB, HONORS, LIKES, LINKS, NOW, PERSON, RESEARCH, WORK } from '@/content';
import { useVersion } from '@/lib/version';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { gsap, ScrollTrigger } from '@/lib/scroll';
import { isPhone, still } from '@/lib/utils';
import { createSeam, drawPoster } from './seam';
import ink from './inkSeam';
import './bleed.css';

const PAPER = RESEARCH[0] as (typeof RESEARCH)[0] & { keywords: string[]; ladders: { who: string; when: string; where: string }[]; epigraph: { text: string; source: string }; pages: number; doi: string };
const WESSO = RESEARCH[1];
const BASE = import.meta.env.BASE_URL;
const host = (href: string) => href.replace(/^https?:\/\//, '').replace(/\/$/, '');

// The paper's short title, broken where a typesetter would: "Not in" / "Mauthner's Sense".
const TITLE = (() => {
  const words = PAPER.short.split(' ');
  return [words.slice(0, 2).join(' '), words.slice(2).join(' ')];
})();

// Fit the poster title to the band's width, no taller than `share` of it.
function fit(el: HTMLElement | null, share: number) {
  if (!el) return;
  const band = el.closest('section') as HTMLElement;
  const lines = [...el.querySelectorAll<HTMLElement>('[data-poster-line]')];
  el.style.fontSize = '100px';
  const left = el.getBoundingClientRect().left;
  const wide = Math.max(...lines.map((l) => l.getBoundingClientRect().right - left));
  const avail = el.getBoundingClientRect().width;
  const lh = parseFloat(getComputedStyle(el).lineHeight) / 100 || 0.9;
  const byWidth = (100 * avail) / wide;
  const byHeight = (band.clientHeight * share) / (lines.length * lh);
  const px = Math.floor(Math.min(byWidth, byHeight, 260) * 0.99);
  el.style.fontSize = `${px}px`;
  band.style.setProperty('--title-size', `${px}px`);
}

const NAV = [
  ['Research', '#research'],
  ['Debate', '#debate'],
  ['Work', '#work'],
  ['Today', '#today'],
  ['Contact', '#contact'],
] as const;

export default function Bleed() {
  useVersion('bleed');
  const gh = useGitHub();
  const { notes, loaded } = useNotes();
  const root = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    const go = () => fit(title.current, 0.5);
    go();
    document.fonts.ready.then(go);
    addEventListener('resize', go);
    return () => removeEventListener('resize', go);
  }, []);

  // The two bleeds, once the poster's fonts are in.
  useEffect(() => {
    const page = root.current!;
    let dead = false;
    const stops: (() => void)[] = [];
    const cue = gsap.to(page.querySelector('.bl-hero__scroll'), {
      autoAlpha: 0,
      ease: 'none',
      scrollTrigger: { trigger: page.querySelector('.bl-hero'), start: 'top top', end: '+=40', scrub: true },
    });
    if (!still) {
      document.fonts.ready.then(() => {
        if (dead) return;
        const vars = getComputedStyle(page);
        page.querySelectorAll<HTMLElement>('[data-poster]').forEach((hero) => {
          const fold = hero.parentElement!;
          const el = fold.querySelector<HTMLElement>('.bl-seam')!;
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
            stops.push(ink(seam));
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
  // On a phone the long line breaks once more, so the title can be set larger.
  const lines = isPhone() ? [TITLE[0], ...TITLE[1].split(' ')] : TITLE;

  return (
    <div className="v-bleed" ref={root}>
      <a className="skip-x" href="#main">Skip to the page</a>
      <main id="main">
        {/* The first fold: the black poster of the paper's title, and its seam. */}
        <div className="bl-fold">
          <section className="bl-hero" data-poster aria-labelledby="bl-name">
            <nav className="bl-nav" aria-label="Sections" data-text>
              {NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
            </nav>
            <p className="bl-hero__title" ref={title} data-text>
              <span className="sr-only-x">{PAPER.short}</span>
              <span aria-hidden="true">
                {lines.map((t) => <span key={t} data-poster-line>{t}</span>)}
              </span>
            </p>
            <div className="bl-hero__by" data-text>
              <h1 id="bl-name" className="bl-hero__name">{PERSON.name}</h1>
              <p className="bl-hero__line">{PERSON.line}</p>
            </div>
            <p className="bl-hero__scroll" aria-hidden="true">Scroll</p>
          </section>
          <div className="bl-seam" aria-hidden="true" />
        </div>

        {/* The manuscript: the abstract first, where the ink stops. */}
        <section className="bl-ms bl-research" id="research" aria-labelledby="research-h">
          <h2 className="bl-margin bl-caps" id="research-h">Abstract</h2>
          <p className="bl-abstract" data-first>{PAPER.abstract}</p>

          <p className="bl-margin bl-caps">The paper</p>
          <div className="bl-paper">
            <h3 className="bl-paper__title">{PAPER.title}</h3>
            <p className="bl-paper__status">{PAPER.status}, {PAPER.pages} pages. DOI {PAPER.doi}</p>
            <p className="bl-paper__keys">{PAPER.keywords.join(', ')}</p>
            <ul className="bl-paper__links">
              {PAPER.links.map((l) => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          <p className="bl-margin bl-caps">One ladder, three times</p>
          <ol className="bl-ladders">
            {PAPER.ladders.map((l) => (
              <li key={l.who}>
                <p className="bl-ladders__when">{l.when}</p>
                <p className="bl-ladders__who">{l.who}</p>
                <p className="bl-ladders__where">{l.where}</p>
              </li>
            ))}
          </ol>

          <p className="bl-margin bl-caps">Also translated</p>
          <article className="bl-wesso" aria-labelledby="wesso-h">
            <h3 id="wesso-h">{WESSO.title}</h3>
            <p className="bl-wesso__status">{WESSO.status}</p>
            <p>{WESSO.abstract}</p>
          </article>
        </section>

        {/* Debate: the two titles on a black band, at display size */}
        <section className="bl-debate" id="debate" aria-labelledby="debate-h">
          <div className="bl-wins">
            <h2 className="bl-caps bl-wins__label" id="debate-h">{CHAPTERS[1].title}</h2>
            {DEBATE.wins.map((w, i) => (
              <div className={`bl-win bl-win--${i}`} key={w.where}>
                <p className="bl-win__title">{w.title}</p>
                <p className="bl-win__event">{w.event}</p>
                <p className="bl-win__where">{w.where}, {w.when}</p>
              </div>
            ))}
          </div>
          <div className="bl-ms bl-team">
            <p className="bl-margin bl-caps">{DEBATE.team.role}</p>
            <div className="bl-team__body">
              <h3 className="bl-team__name">{DEBATE.team.name}</h3>
              <p className="bl-team__line">{DEBATE.team.line}</p>
              <p className="bl-team__record">{DEBATE.team.record}</p>
              <p className="bl-team__links">
                <a className="bl-link" href={DEBATE.team.href}>{host(DEBATE.team.href)}</a>
                <a className="bl-link" href={DEBATE.team.github}>{host(DEBATE.team.github)}</a>
              </p>
            </div>
            <p className="bl-margin bl-caps">Up next</p>
            <ul className="bl-next">
              {DEBATE.next.map((n) => (
                <li key={n.where}><span className="bl-next__where">{n.where}</span> <span className="bl-next__event">{n.event}</span></li>
              ))}
            </ul>
            <p className="bl-margin bl-caps">Before that</p>
            <p className="bl-debate__body">{CHAPTERS[1].body}</p>
          </div>
        </section>

        {/* About */}
        <section className="bl-ms bl-about" id="about" aria-labelledby="about-h">
          <h2 className="bl-margin bl-caps" id="about-h">About</h2>
          <p className="bl-about__short">{PERSON.short.join(' ')}</p>
          <div className="bl-about__cols">
            {PERSON.about.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </section>

        {/* Work: eight plates, captioned in the margin */}
        <section className="bl-work" id="work" aria-labelledby="work-h">
          <div className="bl-ms bl-work__head">
            <h2 className="bl-margin bl-caps" id="work-h">Work</h2>
            <p className="bl-work__title">{CHAPTERS[4].body}</p>
          </div>
          <ol className="bl-plates">
            {WORK.map((w, i) => (
              <li key={w.slug} className={`bl-plate bl-plate--${i % 2 ? 'r' : 'l'}`}>
                <figure>
                  {w.href ? (
                    <a className="bl-plate__img" href={w.href} tabIndex={-1} aria-hidden="true">
                      <img src={BASE + w.img} alt="" loading="lazy" width={1200} height={750} />
                    </a>
                  ) : (
                    <div className="bl-plate__img"><img src={BASE + w.img} alt={`${w.name}, a screenshot`} loading="lazy" width={1200} height={750} /></div>
                  )}
                  <figcaption className="bl-plate__cap">
                    <p className="bl-caps">Plate {i + 1}, {w.kind}</p>
                    <h3 className="bl-plate__name">{w.name}</h3>
                    <p className="bl-plate__line">{w.line}</p>
                    <p className="bl-plate__stack">{w.stack}</p>
                    {w.href && <a className="bl-link" href={w.href}>{host(w.href)}</a>}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </section>

        {/* Today: dated entries, the date in the margin */}
        <section className="bl-ms bl-today" id="today" aria-labelledby="today-h">
          <div className="bl-margin bl-today__date">
            <h2 className="bl-caps" id="today-h">Today</h2>
            {latest && (
              <p className="bl-today__day">
                <span>{formatDate(latest.date, { day: 'numeric' })}</span>
                <span className="bl-today__month">{formatDate(latest.date, { month: 'long', year: 'numeric' })}</span>
              </p>
            )}
          </div>
          <div className="bl-note" aria-live="polite">
            {latest ? (
              latest.body.map((p, i) => <p key={i} className={i === 0 ? 'bl-note__first' : ''}>{p}</p>)
            ) : (
              <p className="bl-note__first">{loaded ? 'The next note lands here.' : 'Finding today’s note.'}</p>
            )}
          </div>
          {earlier.length > 0 && (
            <>
              <p className="bl-margin bl-caps bl-today__label">Earlier</p>
              <div className="bl-earlier">
                <button className="bl-earlier__toggle" aria-expanded={open} aria-controls="bl-earlier-list" onClick={() => setOpen((o) => !o)}>
                  {open ? 'Close the earlier notes' : `Read ${earlier.length} earlier notes`}
                </button>
                <ol id="bl-earlier-list" className="bl-earlier__list" hidden={!open}>
                  {earlier.map((n) => (
                    <li key={n.date}>
                      <p className="bl-earlier__date">{formatDate(n.date)}</p>
                      <div>{n.body.map((p, i) => <p key={i}>{p}</p>)}</div>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          )}
        </section>

        {/* Live from GitHub: an index of commits and repositories */}
        <section className="bl-ms bl-gh" id="github" aria-labelledby="gh-h">
          <h2 className="bl-margin bl-caps" id="gh-h">Live from GitHub</h2>
          <div className="bl-gh__body">
            <a className="bl-gh__user" href={GITHUB.href}>github.com/{GITHUB.user}</a>
            {gh.activity.length > 0 && (
              <ol className="bl-commits" aria-label="Latest commits">
                {gh.activity.slice(0, 6).map((a) => (
                  <li key={a.href}>
                    <a href={a.href}>
                      <span className="bl-commits__msg">{a.message}</span>
                      <span className="bl-commits__meta">{a.repo}, {ago(a.at)}</span>
                    </a>
                  </li>
                ))}
              </ol>
            )}
            <ul className="bl-repos" aria-label="Repositories">
              {gh.repos.slice(0, 6).map((r) => (
                <li key={r.name}>
                  <a href={r.href}>
                    <span className="bl-repos__name">{r.name}</span>
                    <span className="bl-repos__desc">{r.description ?? ''}</span>
                    <span className="bl-repos__lang">{r.language ?? ''}{r.pushedAt ? `${r.language ? ', ' : ''}pushed ${ago(r.pushedAt)}` : ''}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Record: the honours as one running paragraph, the two certificates */}
        <section className="bl-ms bl-record" id="record" aria-labelledby="record-h">
          <h2 className="bl-margin bl-caps" id="record-h">Record</h2>
          <p className="bl-honours">
            {HONORS.map((h, i) => (
              <span key={h.what}>
                {h.what}, <span className="bl-honours__d">{h.detail}</span>{i < HONORS.length - 1 ? '. ' : '.'}
              </span>
            ))}
          </p>
          <ul className="bl-certs">
            {AWARDS.map((a) => (
              <li key={a.site}>
                <a href={a.href}>
                  <img src={BASE + a.img} alt={`Certificate: ${a.site}, ${a.note}`} loading="lazy" width={800} height={1130} />
                  <span className="bl-certs__site">{a.site}</span>
                  <span className="bl-certs__note">{a.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Now */}
        <section className="bl-ms bl-now" id="now" aria-labelledby="now-h">
          <h2 className="bl-margin bl-caps" id="now-h">Now</h2>
          <p className="bl-now__status">{NOW.status}</p>
          <div className="bl-now__cols">
            <div>
              <h3>{NOW.reading.title}</h3>
              <p>{NOW.reading.body}</p>
              <p className="bl-now__shelves">{NOW.reading.shelves.join(', ')}</p>
            </div>
            <div>
              <h3>{NOW.club.title}</h3>
              <p>{NOW.club.body}</p>
            </div>
          </div>
        </section>

        {/* Off the record */}
        <section className="bl-ms bl-off" id="off" aria-labelledby="off-h">
          <h2 className="bl-margin bl-caps" id="off-h">Off the record</h2>
          <div className="bl-off__cols">
            <p><strong>Likes.</strong> {LIKES.join('; ')}.</p>
            <p><strong>Dislikes.</strong> {DISLIKES.join('; ')}.</p>
            <p><strong>Favourites.</strong> {FAVOURITES.join('; ')}</p>
            <p><strong>Courses.</strong> {COURSES.map((c) => `${c.provider} ${c.title}, ${c.note}`).join(' ')}</p>
          </div>
        </section>

        {/* The set piece: one more black band, the aside, and a last tongue of ink toward the epigraph */}
        <div className="bl-fold bl-fold--aside">
          <section className="bl-aside" data-poster aria-label="Aside">
            <p className="bl-aside__text" data-text>{PERSON.aside}</p>
          </section>
          <div className="bl-seam" aria-hidden="true" />
        </div>
        <section className="bl-epigraph" aria-label="The epigraph">
          <figure data-first>
            <blockquote>{PAPER.epigraph.text}</blockquote>
            <figcaption>{PAPER.epigraph.source}</figcaption>
          </figure>
        </section>
      </main>

      {/* The ending: the page goes back to ink. */}
      <footer className="bl-end" id="contact">
        <p className="bl-end__title" aria-hidden="true">
          {TITLE.map((t) => <span key={t}>{t}</span>)}
        </p>
        <div className="bl-end__grid">
          <h2 className="bl-end__h">Contact</h2>
          <ul className="bl-end__links">
            {LINKS.map((l) => (
              <li key={l.label}>
                <span className="bl-end__label">{l.label}</span>
                {l.href ? <a href={l.href}>{l.value}</a> : <span className="bl-end__value">{l.value}</span>}
              </li>
            ))}
          </ul>
        </div>
        <div className="bl-colophon">
          <p>{PERSON.name}. Draft 147 of the portfolio. Not the live site.</p>
          <p>Seam after Codrops SeamTransitions, MIT. Set in Playfair Display and Hanken Grotesk.</p>
        </div>
      </footer>
    </div>
  );
}
