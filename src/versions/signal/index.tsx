// Draft 112, The signal. What he won this fall, in one white sentence on black; the marked words tune in their results.
// The reveal is Codrops InlineHoverReveals (MIT): hoverCards.ts runs the cards, signal.ts and signalText.ts are the look.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/chivo-mono/400.css';
import '@fontsource/chivo-mono/500.css';
import { AWARDS, CHAPTERS, COURSES, DEBATE, DISLIKES, FAVOURITES, GITHUB, HONORS, LIKES, LINKS, NOW, PERSON, RESEARCH, STATS, WORK } from '@/content';
import { useVersion } from '@/lib/version';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { coarse, still } from '@/lib/utils';
import { setUpHoverCards } from './hoverCards';
import { signal } from './signal';
import './base.css';
import './signal.css';

const LOOK = 'signal';
const looks = { [LOOK]: signal };
const NAV = [['today', 'Today'], ['coaching', 'Coaching'], ['research', 'Research'], ['work', 'Work'], ['github', 'GitHub'], ['next', 'Up next']] as const;
const NOTES_OPEN = 5;

const base = import.meta.env.BASE_URL;
const paper = { ...RESEARCH[0], ladders: RESEARCH[0].ladders!, keywords: RESEARCH[0].keywords!, epigraph: RESEARCH[0].epigraph! };
const prayer = RESEARCH[1];
const team = DEBATE.team;
const chapter = (id: (typeof CHAPTERS)[number]['id']) => CHAPTERS.find((c) => c.id === id)!.body;
const work = (slug: (typeof WORK)[number]['slug']) => WORK.find((x) => x.slug === slug)!;
const bare = (href: string) => href.replace(/^https?:\/\//, '').replace(/\/$/, '');
const stats = STATS.map((s) => `${s.label}: ${s.to}${s.suffix}.`);
const day = (iso: string) => formatDate(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

function Out({ href, children, className = 'out' }: { href: string; children: ReactNode; className?: string }) {
  const mail = href.startsWith('mailto:');
  return <a className={className} href={href} target={mail ? undefined : '_blank'} rel={mail ? undefined : 'noreferrer'}>{children}</a>;
}

// A marked word and the lines of its note (plain text: a note never holds a link, everything in it is also below).
type Mark = [word: string, ...lines: string[]];

// One of his sentences with its marked words: the base's block (label, statement, cards).
function Passage({ id, text, marks = [], label, className = '' }: { id: string; text: string; marks?: Mark[]; label?: ReactNode; className?: string }) {
  const found = marks
    .map(([word, ...lines]) => ({ word, lines, at: text.indexOf(word) }))
    .filter((m) => m.at >= 0)
    .sort((a, b) => a.at - b.at);
  const parts: ReactNode[] = [];
  let pos = 0;
  found.forEach((m, i) => {
    if (m.at < pos) return;
    parts.push(text.slice(pos, m.at));
    parts.push(<button key={i} type="button" className="term" aria-describedby={`${id}-${i}`}>{m.word}</button>);
    pos = m.at + m.word.length;
  });
  parts.push(text.slice(pos));
  return (
    <div className={`passage ${className}`}>
      {label}
      <p className="statement">{parts}</p>
      <div className="cards">
        {found.map((m, i) => (
          <div className="card" id={`${id}-${i}`} role="tooltip" data-slot="tooltip-content" key={i}>
            <span className="card__label" />
            <span className="card__text">{m.lines.map((line, j) => <span className="card__line" key={j}>{line}</span>)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// What each marked word carries. Every line is content.ts.
const win = (i: number): Mark => [DEBATE.wins[i].where, `${DEBATE.wins[i].title}, ${DEBATE.wins[i].event}, ${DEBATE.wins[i].when}`];
const LEAD: Mark[] = [
  win(0),
  win(1),
  ['TOC bid', `${HONORS[3].what}, ${HONORS[3].detail}`],
  ['Lincoln Douglas', ...DEBATE.next.map((n) => `Up next: ${n.event}, ${n.where}`)],
];
const ABOUT_ONE: Mark[] = [
  ['philosophy', NOW.club.body],
  ['a paper', paper.short, `${paper.status}, ${paper.pages} pages`],
];
const ABOUT_TWO: Mark[] = [
  ['an assistant', `${work('jarvis').name}, ${work('jarvis').kind}`],
  ['MITEZ', chapter('mitez')],
];
const COACH: Mark[] = [
  ['Skeptical', team.line],
  ['head coach', team.record],
];
const RESEARCH_MARKS: Mark[] = [
  ['Wittgenstein', `${paper.ladders[2].who}, ${paper.ladders[2].when}`, paper.ladders[2].where],
  ['Mauthner', `${paper.ladders[1].who}, ${paper.ladders[1].when}`, paper.ladders[1].where],
  ['a DOI', paper.doi!],
];
const WORK_MARKS: Mark[] = [
  ['Sites', `${work('lastseen').name}, ${work('lastseen').kind}`, work('lastseen').line],
  ['an assistant', `${work('jarvis').name}, ${work('jarvis').kind}`, work('jarvis').line],
  ['the page you are reading', `${HONORS[2].what}, ${HONORS[2].detail}`],
];
const RECORD_MARKS: Mark[] = [['WD Awards Favourite', ...AWARDS.map((a) => `${a.site}: ${a.note}`)]];
const NEXT_MARKS: Mark[] = DEBATE.next.map((n): Mark => [n.where, `Up next: ${n.event}`]);
const record = HONORS.map((h) => `${h.what}, ${h.detail}.`).join(' ');

// The authored opening: once, on arrival, the first tournament tunes in by itself and fades, so the page shows what
// it does before anyone points. It goes through the base's own pointer listeners, never takes focus, and stands
// down at the first move, scroll, key or touch.
function openOnce(abort: AbortSignal) {
  if (still || window.scrollY > 8 || window.location.hash) return;
  const term = document.querySelector<HTMLElement>('.opening .term');
  const card = term && document.getElementById(term.getAttribute('aria-describedby') ?? '');
  if (!term || !card) return;
  const acts = ['pointermove', 'pointerdown', 'wheel', 'touchstart', 'keydown'] as const;
  const fire = (type: 'pointerover' | 'pointerout') => {
    const r = term.getBoundingClientRect();
    term.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: 'mouse', clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, relatedTarget: type === 'pointerout' ? document.body : null }));
  };
  const own = new AbortController();
  abort.addEventListener('abort', () => own.abort(), { once: true });
  let shown = false;
  let timer = 0;
  const done = () => {
    window.clearTimeout(timer);
    own.abort();
    if (shown && !abort.aborted && !term.matches(':hover')) fire('pointerout');
  };
  acts.forEach((type) => window.addEventListener(type, done, { passive: true, signal: own.signal }));
  timer = window.setTimeout(() => {
    if (abort.aborted || window.scrollY > 8 || document.hidden) return done();
    shown = true;
    fire('pointerover');
    timer = window.setTimeout(done, 2600);
  }, 1100);
}

export default function Signal() {
  useVersion('signal');
  const gh = useGitHub();
  const { notes, loaded } = useNotes();
  const [earlier, setEarlier] = useState(false);
  const ghSection = useRef<HTMLElement>(null);

  useEffect(() => {
    const off = new AbortController();
    document.fonts.ready.then(() => {
      if (off.signal.aborted) return;
      setUpHoverCards({ looks, signal: off.signal });
      openOnce(off.signal);
    });
    return () => off.abort();
  }, []);

  const repos = gh.repos.slice(0, 6);
  const repoKey = repos.map((r) => r.name).join(' ');
  // The GitHub sentence is written when its data arrives, so its words are set up then.
  useEffect(() => {
    document.fonts.ready.then(() => ghSection.current && looks[LOOK].setup?.(ghSection.current));
  }, [repoKey]);

  const names = repos.slice(0, 4).map((r) => r.name);
  const lately = names.length
    ? `Lately on GitHub: ${names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0]}.`
    : 'His repositories, live from GitHub.';
  const repoMarks: Mark[] = repos.slice(0, 4).map((r): Mark => {
    const last = gh.activity.find((a) => a.repo === r.name);
    return [
      r.name,
      ...(r.description ? [r.description] : []),
      ...(last ? [`Latest commit ${ago(last.at)}: ${last.message}`] : r.pushedAt ? [`Pushed ${ago(r.pushedAt)}`] : []),
    ];
  });

  const latest = notes[0];
  const shown = earlier ? notes.slice(1) : notes.slice(1, 1 + NOTES_OPEN);
  const behind = notes.length - 1 - NOTES_OPEN;

  return (
    <div className="v-signal" id="top">
      <a className="skip-x" href="#main">Skip to the page</a>

      <header className="masthead">
        <h1 className="masthead__name">{PERSON.name}</h1>
        <p className="masthead__line">{PERSON.line}</p>
        <nav className="masthead__nav" aria-label="Sections">
          {NAV.map(([id, word]) => <a href={`#${id}`} key={id}>{word}</a>)}
        </nav>
      </header>

      <main id="main">
        <section className="opening" data-variation={LOOK} aria-label="This fall">
          <Passage
            id="lead"
            className="is-lead"
            text={chapter('debate')}
            marks={LEAD}
            label={<p className="label">{coarse ? 'Tap a yellow word.' : 'Point at a yellow word.'}</p>}
          />
          <div className="wins">
            {DEBATE.wins.map((w) => (
              <article key={w.where}>
                <h2 className="wins__title">{w.title}</h2>
                <p className="wins__event">{w.event}</p>
                <p className="mono">{w.where}, {w.when}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="variation about" id="about" data-variation={LOOK} aria-labelledby="about-h">
          <h2 className="variation__title" id="about-h">About</h2>
          <Passage id="about-a" className="is-mid" text={PERSON.about[0]} marks={ABOUT_ONE} />
          <Passage id="about-b" className="is-mid is-right" text={PERSON.about[1]} marks={ABOUT_TWO} />
          <p className="about__aside mono">{PERSON.aside}</p>
        </section>

        <section className="variation today" id="today" aria-labelledby="today-h">
          <h2 className="variation__title" id="today-h">Today</h2>
          <div className="today__latest" aria-busy={!loaded}>
            {latest ? (
              <article className="note note--latest">
                <p className="mono"><time dateTime={latest.date}>{day(latest.date)}</time></p>
                {latest.body.map((p, i) => <p className="note__body" key={i}>{p}</p>)}
              </article>
            ) : (
              loaded && (
                <article className="note note--latest">
                  <p className="mono">Nothing posted yet. Meanwhile:</p>
                  <p className="note__body">{NOW.status}</p>
                </article>
              )
            )}
          </div>
          {shown.length > 0 && (
            <div className="today__earlier">
              {shown.map((n) => (
                <article className="note" key={n.date}>
                  <p className="mono"><time dateTime={n.date}>{day(n.date)}</time></p>
                  {n.body.map((p, i) => <p className="note__small" key={i}>{p}</p>)}
                </article>
              ))}
              {behind > 0 && !earlier && (
                <button type="button" className="more" onClick={() => setEarlier(true)}>Earlier notes</button>
              )}
            </div>
          )}
        </section>

        <section className="variation coaching" id="coaching" data-variation={LOOK} aria-labelledby="coaching-h">
          <h2 className="variation__title" id="coaching-h">Coaching</h2>
          <Passage id="coach" className="is-lead" text={chapter('coach')} marks={COACH} />
          <article className="team">
            <div className="team__head">
              <h3 className="team__name">{team.name}</h3>
              <p className="mono team__role">{team.role}</p>
            </div>
            <p className="team__line">{team.line}</p>
            <div className="team__record">
              <h4 className="mono">Record</h4>
              <p>{team.record}</p>
            </div>
            <p className="team__link"><Out href={team.href}>{bare(team.href)}</Out></p>
          </article>
        </section>

        <section className="variation" id="research" data-variation={LOOK} aria-labelledby="research-h">
          <h2 className="variation__title" id="research-h">Research</h2>
          <Passage id="research-a" className="is-big" text={chapter('research')} marks={RESEARCH_MARKS} />
          <article className="paper">
            <h3 className="paper__title">{paper.title}</h3>
            <p className="paper__status mono">{paper.status}. {paper.pages} pages. DOI {paper.doi}</p>
            <p className="paper__abstract">{paper.abstract}</p>
            <figure className="paper__epigraph">
              <blockquote>{paper.epigraph.text}</blockquote>
              <figcaption className="mono">{paper.epigraph.source}</figcaption>
            </figure>
            <ol className="paper__ladders">
              {paper.ladders.map((l) => (
                <li key={l.who}>
                  <span className="paper__when">{l.when}</span>
                  <span className="paper__who">{l.who}</span>
                  <span className="mono">{l.where}</span>
                </li>
              ))}
            </ol>
            <p className="paper__keywords mono">Keywords: {paper.keywords.join(', ')}.</p>
            <p className="paper__links">
              {paper.links.map((l) => <Out href={l.href} key={l.label}>{l.label}</Out>)}
            </p>
            <div className="prayer">
              <h4 className="prayer__title">{prayer.title}</h4>
              <p className="mono">{prayer.status}</p>
              <p className="prayer__body">{prayer.abstract}</p>
            </div>
          </article>
        </section>

        <section className="variation" id="work" data-variation={LOOK} aria-labelledby="work-h">
          <h2 className="variation__title" id="work-h">Work</h2>
          <Passage id="work-a" className="is-big" text={chapter('builds')} marks={WORK_MARKS} />
          <div className="bands">
            {WORK.map((w) => (
              <article className="band" key={w.slug}>
                <div className="band__strip">
                  <h3 className="band__name">{w.name}</h3>
                  <p className="mono band__kind">{w.n} {w.kind}</p>
                </div>
                <div className="band__shot">
                  <img src={base + w.img} alt={`${w.name}, screenshot`} loading="lazy" width={1200} height={680} />
                </div>
                <div className="band__foot">
                  <p className="band__line">{w.line}</p>
                  <p className="mono band__meta">
                    <span>{w.stack}</span>
                    {w.href && <Out href={w.href}>{bare(w.href)}</Out>}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="variation" id="github" data-variation={LOOK} aria-labelledby="github-h" ref={ghSection}>
          <h2 className="variation__title" id="github-h">Live from GitHub</h2>
          <Passage id="gh" key={repoKey} className="is-big" text={lately} marks={repoMarks} />
          <div className={gh.activity.length ? 'hub hub--live' : 'hub'}>
            {gh.activity.length > 0 && (
              <div className="hub__commits">
                <h3 className="mono hub__head">Latest commits{gh.commitsThisMonth ? `, ${gh.commitsThisMonth} this month` : ''}</h3>
                {gh.activity.slice(0, 7).map((a) => (
                  <p key={a.href} className="hub__commit">
                    <Out href={a.href}>{a.message}</Out>
                    <span>{a.repo}, {ago(a.at)}</span>
                  </p>
                ))}
              </div>
            )}
            <div className="hub__repos">
              {repos.map((r) => (
                <p key={r.name}>
                  <Out className="hub__repo" href={r.href}>{r.name}</Out>
                  {r.description && <span className="hub__desc">{r.description}</span>}
                  <span className="mono">{[r.language, r.pushedAt && `pushed ${ago(r.pushedAt)}`].filter(Boolean).join(', ')}</span>
                </p>
              ))}
            </div>
            <p className="hub__all mono">All of it: <Out href={GITHUB.href}>{bare(GITHUB.href)}</Out></p>
          </div>
        </section>

        <section className="variation" id="record" data-variation={LOOK} aria-labelledby="record-h">
          <h2 className="variation__title" id="record-h">Record</h2>
          <div className="record">
            <Passage id="record-a" className="is-mid" text={record} marks={RECORD_MARKS} />
            <p className="record__stats mono">{stats.join(' ')}</p>
            <div className="record__awards">
              {AWARDS.map((a) => (
                <a href={a.href} target="_blank" rel="noreferrer" key={a.site}>
                  <img src={base + a.img} alt={`Certificate: ${a.site}`} loading="lazy" width={720} height={1018} />
                  <span className="record__site">{a.site}</span>
                  <span className="mono">{a.note}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="variation" id="now" aria-labelledby="now-h">
          <h2 className="variation__title" id="now-h">Now</h2>
          <div className="now">
            <article>
              <h3 className="now__title">{NOW.reading.title}</h3>
              <p className="now__body">{NOW.reading.body}</p>
              <ul className="now__shelves">{NOW.reading.shelves.map((s) => <li key={s}>{s}</li>)}</ul>
            </article>
            <article>
              <h3 className="now__title">{NOW.club.title}</h3>
              <p className="now__body">{NOW.club.body}</p>
            </article>
          </div>
        </section>

        <section className="variation" id="off" aria-labelledby="off-h">
          <h2 className="variation__title" id="off-h">Off the record</h2>
          <div className="off">
            <div className="off__big">
              <h3 className="mono">Likes</h3>
              {LIKES.map((x) => <p key={x}>{x}</p>)}
            </div>
            <div className="off__big">
              <h3 className="mono">Dislikes</h3>
              {DISLIKES.map((x) => <p key={x}>{x}</p>)}
            </div>
            <div>
              <h3 className="mono">Favourites</h3>
              {FAVOURITES.map((x) => <p className="off__small" key={x}>{x}</p>)}
            </div>
            <div>
              <h3 className="mono">Courses</h3>
              {COURSES.map((c) => <p className="off__small" key={c.title}>{c.title}, {c.provider}. <span className="soft">{c.note}</span></p>)}
            </div>
          </div>
        </section>

        <section className="variation" id="contact" aria-labelledby="contact-h">
          <h2 className="variation__title" id="contact-h">Contact</h2>
          <div className="reach">
            {LINKS.map((l) => (
              <p key={l.label}>
                <span className="mono">{l.label}</span>
                {l.href ? <Out href={l.href}>{l.value}</Out> : <span className="reach__value">{l.value}</span>}
              </p>
            ))}
          </div>
        </section>

        <section className="variation closing" id="next" data-variation={LOOK} aria-labelledby="next-h">
          <h2 className="variation__title" id="next-h">Up next</h2>
          <Passage id="next-a" className="is-lead" text={NOW.status} marks={NEXT_MARKS} />
          <div className="next">
            {DEBATE.next.map((n) => (
              <article key={n.where}>
                <h3 className="next__where">{n.where}</h3>
                <p className="mono">{n.event}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="colophon">
        <p>Draft 112 of the portfolio. Not the live site.</p>
        <p>Inline reveals after Codrops InlineHoverReveals, MIT.</p>
        <p><a href="#top">Back to the top</a></p>
      </footer>
    </div>
  );
}
