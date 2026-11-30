// Draft 111, The carry. His own sentences set very large; the marked words open what they carry in content.ts.
// The reveal is Codrops InlineHoverReveals (MIT): hoverCards.ts runs the cards, entry.ts is the look.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import '@fontsource-variable/instrument-sans/index.css';
import { AWARDS, CHAPTERS, COURSES, DEBATE, DISLIKES, FAVOURITES, GITHUB, HONORS, LIKES, LINKS, NOW, PERSON, RESEARCH, STATS, WORK } from '@/content';
import { useVersion } from '@/lib/version';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { coarse, still } from '@/lib/utils';
import { setUpHoverCards } from './hoverCards';
import { entry } from './entry';
import './base.css';
import './carry.css';

// The scene. A variation changes the look here (and its two files), the sentence that leads, and the tokens in carry.css.
const LOOK = 'entry';
const looks = { [LOOK]: entry };
const NAV = [['today', 'Today'], ['debate', 'Debate'], ['research', 'Research'], ['work', 'Work'], ['github', 'GitHub'], ['contact', 'Contact']] as const;
const NOTES_OPEN = 5;

const base = import.meta.env.BASE_URL;
const paper = { ...RESEARCH[0], ladders: RESEARCH[0].ladders!, keywords: RESEARCH[0].keywords!, epigraph: RESEARCH[0].epigraph! };
const prayer = RESEARCH[1];
const team = DEBATE.team;
const chapter = (id: (typeof CHAPTERS)[number]['id']) => CHAPTERS.find((c) => c.id === id)!.body;
const work = (slug: (typeof WORK)[number]['slug']) => {
  const w = WORK.find((x) => x.slug === slug)!;
  return { ...w, href: w.href ?? '' };
};
const bare = (href: string) => href.replace(/^https?:\/\//, '').replace(/\/$/, '');
const stats = STATS.map((s) => `${s.label}: ${s.to}${s.suffix}.`);
const day = (iso: string) => formatDate(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

function Out({ href, children }: { href: string; children: ReactNode }) {
  const mail = href.startsWith('mailto:');
  return <a className="out" href={href} target={mail ? undefined : '_blank'} rel={mail ? undefined : 'noreferrer'}>{children}</a>;
}

// A marked word and the lines of its entry.
type Mark = [word: string, ...lines: ReactNode[]];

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
            {m.lines.map((line, j) => <span className="card__text" key={j}>{line}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
}

// What each marked word carries. Every line is content.ts.
const win = (i: number): Mark => [DEBATE.wins[i].where, `${DEBATE.wins[i].title}.`, `${DEBATE.wins[i].event}, ${DEBATE.wins[i].when}.`];
const ladder = (word: string, i: number): Mark => [word, `${paper.ladders[i].who}, ${paper.ladders[i].when}.`, `${paper.ladders[i].where}.`];
const place = (word: string, i: number): Mark => [word, `${paper.status}.`, <Out href={paper.links[i].href}>Open on {paper.links[i].label}</Out>];
const reach = (word: string, i: number): Mark => {
  const l = LINKS[i];
  return [word, `${l.label}.`, l.href ? <Out href={l.href}>{l.value}</Out> : l.value];
};

const ABOUT_ONE: Mark[] = [
  ['debating', ...DEBATE.wins.map((w) => `${w.title}, ${w.event}, ${w.where}, ${w.when}.`)],
  ['Lincoln Douglas', `${team.name}. ${team.role}.`, team.line, <Out href={team.href}>{bare(team.href)}</Out>],
  ['philosophy', NOW.club.body, NOW.reading.body],
  ['research', `${paper.keywords.join(', ')}.`],
  ['a paper', paper.title, `${paper.status}. ${paper.pages} pages.`, <>{paper.links.map((l) => <Out href={l.href} key={l.label}>{l.label}</Out>)}</>],
];
const ABOUT_TWO: Mark[] = [
  ['websites', chapter('builds')],
  ['tools', `${work('spread').name}. ${work('spread').kind}.`, work('spread').line, <Out href={work('spread').href}>{bare(work('spread').href)}</Out>],
  ['an assistant', `${work('jarvis').name}. ${work('jarvis').kind}.`, work('jarvis').line],
  ['MITEZ', chapter('mitez'), <Out href={work('mitez').href}>{bare(work('mitez').href)}</Out>],
  ['free', stats[0], stats[1]],
];
const debateBody = chapter('debate');
const debateCut = debateBody.indexOf('. ') + 1;
const DEBATE_LEAD: Mark[] = [win(0), win(1)];
const DEBATE_REST: Mark[] = [['Lincoln Douglas', ...DEBATE.next.map((n) => `Up next: ${n.event} at ${n.where}.`)]];
const COACH: Mark[] = [
  ['Skeptical', team.line, <Out href={team.href}>{bare(team.href)}</Out>],
  ['head coach', team.record],
];
const RESEARCH_MARKS: Mark[] = [
  ladder('Wittgenstein', 2),
  ladder('Mauthner', 1),
  ladder('the skeptic’s critique', 0),
  ['a DOI', paper.doi, <Out href={paper.links[0].href}>Open the DOI</Out>],
  place('Zenodo', 1),
  place('PhilArchive', 2),
  place('Google Scholar', 3),
];
const WORK_MARKS: Mark[] = [
  ['Sites', `${work('lastseen').name}. ${work('lastseen').kind}.`, work('lastseen').line, <Out href={work('lastseen').href}>{bare(work('lastseen').href)}</Out>],
  ['the page you are reading', `${HONORS[2].what}, ${HONORS[2].detail}.`, <Out href={AWARDS[0].href}>{AWARDS[0].site}</Out>],
];
const NOW_MARKS: Mark[] = DEBATE.next.map((n): Mark => [n.where, `Up next: ${n.event}.`]);
const RECORD_MARKS: Mark[] = [['WD Awards Favourite', ...AWARDS.map((a) => <>{a.note}. <Out href={a.href}>{a.site}</Out></>)]];
const CONTACT: Mark[] = [reach('Founder', 0), reach('MITEZ', 5), reach('head coach', 6), reach('Skeptical', 4), reach('debater', 1), reach('researcher', 3), reach('developer', 2)];
// His daily note is his words too: any of these that turn up in it are marked.
const NOTE_MARKS: Mark[] = [
  win(0),
  win(1),
  ...NOW_MARKS,
  ['philosophy club', NOW.club.body],
  ['absurdist fiction', NOW.reading.body],
  ['Skeptical', `${team.role}.`, team.line],
  ['MITEZ', chapter('mitez')],
];
// The authored opening: once, on arrival, the last marked word of the first paragraph opens by itself and falls
// back, so the page shows what it does before anyone points. It goes through the base's own pointer listeners
// (nothing in hoverCards.ts changes), never takes focus, and stands down at the first move, scroll, key or touch.
function openOnce(signal: AbortSignal) {
  if (still || window.scrollY > 8 || window.location.hash) return;
  const terms = document.querySelectorAll<HTMLElement>('.opening__first .term');
  const term = terms[terms.length - 1];
  const card = term && document.getElementById(term.getAttribute('aria-describedby') ?? '');
  if (!term || !card) return;
  const acts = ['pointermove', 'pointerdown', 'wheel', 'touchstart', 'keydown'] as const;
  const fire = (type: 'pointerover' | 'pointerout') => {
    const r = term.getBoundingClientRect();
    term.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType: 'mouse', clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, relatedTarget: type === 'pointerout' ? document.body : null }));
  };
  const own = new AbortController();
  signal.addEventListener('abort', () => own.abort(), { once: true });
  let shown = false;
  let timer = 0;
  const done = () => {
    window.clearTimeout(timer);
    own.abort();
    // the visitor's own pointer is on the word or its entry: it is theirs now
    if (shown && !signal.aborted && !term.matches(':hover') && !card.matches(':hover')) fire('pointerout');
  };
  acts.forEach((type) => window.addEventListener(type, done, { passive: true, signal: own.signal }));
  timer = window.setTimeout(() => {
    if (signal.aborted || window.scrollY > 8 || document.hidden) return done();
    shown = true;
    fire('pointerover');
    timer = window.setTimeout(done, 2400);
  }, 900);
}

const record = HONORS.map((h) => `${h.what}, ${h.detail}.`).join(' ');

export default function Carry() {
  useVersion('carry');
  const gh = useGitHub();
  const { notes, loaded } = useNotes();
  const [earlier, setEarlier] = useState(false);
  const ghSection = useRef<HTMLElement>(null);
  const todaySection = useRef<HTMLElement>(null);

  // The cards, once the fonts are in (the look measures the text).
  useEffect(() => {
    const off = new AbortController();
    document.fonts.ready.then(() => {
      if (off.signal.aborted) return;
      setUpHoverCards({ looks, signal: off.signal });
      openOnce(off.signal);
    });
    return () => off.abort();
  }, []);

  const repos = gh.repos.slice(0, 5);
  const repoKey = repos.map((r) => r.name).join(' ');
  const latest = notes[0];
  // The GitHub sentence and today's note are written when their data arrives, so their words are set up then.
  useEffect(() => {
    document.fonts.ready.then(() => [ghSection.current, todaySection.current].forEach((el) => el && looks[LOOK].setup?.(el)));
  }, [repoKey, latest?.date]);

  const names = repos.map((r) => r.name);
  const lately = `Lately on GitHub: ${names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0]}.`;
  const repoMarks: Mark[] = repos.map((r): Mark => {
    const last = gh.activity.find((a) => a.repo === r.name);
    return [
      r.name,
      ...(r.description ? [r.description] : []),
      ...(r.language ? [`${r.language}.`] : []),
      ...(last ? [`Latest commit ${ago(last.at)}: ${last.message}`] : r.pushedAt ? [`Pushed ${ago(r.pushedAt)}.`] : []),
      <Out href={r.href}>{bare(r.href)}</Out>,
    ];
  });

  const shown = earlier ? notes.slice(1) : notes.slice(1, 1 + NOTES_OPEN);
  const behind = notes.length - 1 - NOTES_OPEN;

  return (
    <div className="v-carry" id="top">
      <a className="skip-x" href="#main">Skip to the page</a>

      <header className="masthead">
        <h1 className="masthead__name">{PERSON.name}</h1>
        <p className="masthead__line">{PERSON.line}</p>
        <nav className="masthead__nav" aria-label="Sections">
          {NAV.map(([id, word]) => <a href={`#${id}`} key={id}>{word}</a>)}
        </nav>
      </header>

      <main id="main">
        <section className="opening" data-variation={LOOK} aria-label="About">
          <Passage
            id="about-a"
            className="opening__first"
            text={PERSON.about[0]}
            marks={ABOUT_ONE}
            label={<p className="label">{coarse ? 'Tap a blue word.' : 'Point at a blue word.'}</p>}
          />
          <Passage id="about-b" text={PERSON.about[1]} marks={ABOUT_TWO} />
          <p className="aside-note">{PERSON.aside}</p>
        </section>

        <section className="variation" id="today" data-variation={LOOK} aria-labelledby="today-h" ref={todaySection}>
          <h2 className="variation__title" id="today-h">Today</h2>
          <div className="today__latest" aria-busy={!loaded}>
            {latest
              ? latest.body.map((p, i) => (
                  <Passage
                    id={`note-${i}`}
                    key={latest.date + i}
                    text={p}
                    marks={NOTE_MARKS}
                    label={i === 0 ? <p className="label"><time dateTime={latest.date}>{day(latest.date)}</time></p> : undefined}
                  />
                ))
              : loaded && <Passage id="note-none" text={NOW.status} marks={NOW_MARKS} label={<p className="label">Nothing posted yet. Meanwhile:</p>} />}
          </div>
          {shown.length > 0 && (
            <div className="today__earlier">
              {shown.map((n) => (
                <article key={n.date}>
                  <p className="label"><time dateTime={n.date}>{day(n.date)}</time></p>
                  {n.body.map((p, i) => <p className="reading" key={i}>{p}</p>)}
                </article>
              ))}
              {behind > 0 && !earlier && (
                <button type="button" className="more" onClick={() => setEarlier(true)}>Earlier</button>
              )}
            </div>
          )}
        </section>

        <section className="variation" id="debate" data-variation={LOOK} aria-labelledby="debate-h">
          <h2 className="variation__title" id="debate-h">Debate</h2>
          <Passage id="debate-a" className="is-display" text={debateBody.slice(0, debateCut)} marks={DEBATE_LEAD} />
          <div className="wins">
            {DEBATE.wins.map((w) => (
              <article key={w.where}>
                <p className="label">{w.when}</p>
                <h3 className="wins__title">{w.title}</h3>
                <p className="wins__where">{w.where}</p>
                <p className="plain">{w.event}</p>
              </article>
            ))}
          </div>
          <Passage id="debate-b" className="is-left" text={debateBody.slice(debateCut + 1)} marks={DEBATE_REST} />
          <div className="next">
            <h3 className="label">Up next</h3>
            {DEBATE.next.map((n) => (
              <p key={n.where}><span className="headword">{n.where}</span><span className="plain">{n.event}</span></p>
            ))}
          </div>
          <Passage id="debate-c" className="is-right" text={chapter('coach')} marks={COACH} />
          <article className="team">
            <div>
              <h3 className="headword">{team.name}</h3>
              <p className="plain">{team.role}</p>
            </div>
            <p className="plain">{team.line}</p>
            <div>
              <p className="plain">{team.record}</p>
              <p className="plain"><Out href={team.href}>{bare(team.href)}</Out></p>
            </div>
          </article>
        </section>

        <section className="variation" id="research" data-variation={LOOK} aria-labelledby="research-h">
          <h2 className="variation__title" id="research-h">Research</h2>
          <Passage id="research-a" text={chapter('research')} marks={RESEARCH_MARKS} />
          <article className="paper">
            <h3 className="paper__title">{paper.title}</h3>
            <p className="paper__status plain">{paper.status}. {paper.pages} pages.</p>
            <p className="paper__abstract reading">{paper.abstract}</p>
            <figure className="paper__epigraph">
              <blockquote>{paper.epigraph.text}</blockquote>
              <figcaption className="plain">{paper.epigraph.source}</figcaption>
            </figure>
            <div className="paper__ladders">
              {paper.ladders.map((l) => (
                <p key={l.who}><span className="headword">{l.who}</span><span className="plain">{l.when}. {l.where}.</span></p>
              ))}
            </div>
            <p className="paper__keywords plain">Keywords: {paper.keywords.join(', ')}.</p>
            <p className="paper__links">
              {paper.links.map((l) => <Out href={l.href} key={l.label}>{l.label}</Out>)}
            </p>
          </article>
          <article className="prayer">
            <h3 className="headword">{prayer.title}</h3>
            <p className="plain">{prayer.status}.</p>
            <p className="plain">{prayer.abstract}</p>
          </article>
        </section>

        <section className="variation" id="work" data-variation={LOOK} aria-labelledby="work-h">
          <h2 className="variation__title" id="work-h">Work</h2>
          <Passage id="work-a" text={chapter('builds')} marks={WORK_MARKS} />
          <div className="projects">
            {WORK.map((w) => (
              <article className="project" key={w.slug}>
                <p className="project__head"><span className="project__name">{w.name}</span> <span className="project__kind">{w.kind}</span></p>
                {w.href ? (
                  <a className="project__shot" href={w.href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                    <img src={base + w.img} alt="" loading="lazy" width={1200} height={680} />
                  </a>
                ) : (
                  <span className="project__shot"><img src={base + w.img} alt="" loading="lazy" width={1200} height={680} /></span>
                )}
                <div className="project__foot">
                  <p className="plain">{w.line}</p>
                  <p className="plain">
                    <span className="soft">{w.stack}</span>
                    {w.href && <Out href={w.href}>{bare(w.href)}</Out>}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="variation" id="github" data-variation={LOOK} aria-labelledby="github-h" ref={ghSection}>
          <h2 className="variation__title" id="github-h">Live from GitHub</h2>
          <Passage id="gh" key={repoKey} text={lately} marks={repoMarks} />
          <div className={gh.activity.length ? 'hub hub--live' : 'hub'}>
            {gh.activity.length > 0 && (
              <div className="hub__commits">
                <h3 className="label">Latest commits{gh.commitsThisMonth ? `, ${gh.commitsThisMonth} this month` : ''}</h3>
                {gh.activity.slice(0, 6).map((a) => (
                  <p key={a.href}>
                    <Out href={a.href}>{a.message}</Out>
                    <span className="soft">{a.repo}, {ago(a.at)}</span>
                  </p>
                ))}
              </div>
            )}
            <div className="hub__repos">
              {repos.map((r) => (
                <p key={r.name}>
                  <a className="headword" href={r.href} target="_blank" rel="noreferrer">{r.name}</a>
                  {r.description && <span className="plain">{r.description}</span>}
                  <span className="plain soft">{[r.language, r.pushedAt && `pushed ${ago(r.pushedAt)}`].filter(Boolean).join(', ')}</span>
                </p>
              ))}
            </div>
            <p className="hub__all plain">All of it: <Out href={GITHUB.href}>{bare(GITHUB.href)}</Out></p>
          </div>
        </section>

        <section className="variation" id="now" data-variation={LOOK} aria-labelledby="now-h">
          <h2 className="variation__title" id="now-h">Now</h2>
          <Passage id="now-a" text={NOW.status} marks={NOW_MARKS} />
          <div className="now">
            <article>
              <h3 className="headword">{NOW.reading.title}</h3>
              <p className="plain">{NOW.reading.body}</p>
              <p className="now__shelves">{NOW.reading.shelves.map((s) => <span key={s}>{s}</span>)}</p>
            </article>
            <article>
              <h3 className="headword">{NOW.club.title}</h3>
              <p className="plain">{NOW.club.body}</p>
            </article>
          </div>
        </section>

        <section className="variation" id="record" data-variation={LOOK} aria-labelledby="record-h">
          <h2 className="variation__title" id="record-h">Record</h2>
          <div className="record">
            <Passage id="record-a" className="is-mid" text={record} marks={RECORD_MARKS} />
            <p className="record__stats plain">{stats.join(' ')}</p>
            <div className="record__awards">
              {AWARDS.map((a) => (
                <a href={a.href} target="_blank" rel="noreferrer" key={a.site}>
                  <img src={base + a.img} alt={`Certificate: ${a.site}`} loading="lazy" width={720} height={1018} />
                  <span className="plain">{a.site}</span>
                  <span className="plain soft">{a.note}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="variation" id="off" aria-labelledby="off-h">
          <h2 className="variation__title" id="off-h">Off the record</h2>
          <div className="off">
            <div>
              <h3 className="label">Likes</h3>
              {LIKES.map((x) => <p className="reading" key={x}>{x}</p>)}
            </div>
            <div>
              <h3 className="label">Dislikes</h3>
              {DISLIKES.map((x) => <p className="reading" key={x}>{x}</p>)}
            </div>
            <div>
              <h3 className="label">Favourites</h3>
              {FAVOURITES.map((x) => <p className="reading" key={x}>{x}</p>)}
            </div>
            <div>
              <h3 className="label">Courses</h3>
              {COURSES.map((c) => <p className="reading" key={c.title}>{c.title}, {c.provider}. <span className="plain soft">{c.note}</span></p>)}
            </div>
          </div>
        </section>

        <section className="variation closing" id="contact" data-variation={LOOK} aria-labelledby="contact-h">
          <h2 className="variation__title" id="contact-h">Contact</h2>
          <div className="reach">
            {LINKS.map((l) => (
              <p key={l.label}>
                <span className="label">{l.label}</span>
                {l.href ? <Out href={l.href}>{l.value}</Out> : <span className="reach__value">{l.value}</span>}
              </p>
            ))}
          </div>
          <Passage id="contact-a" className="is-display" text={PERSON.line} marks={CONTACT} label={<p className="label">{PERSON.name}</p>} />
        </section>
      </main>

      <footer className="colophon">
        <p>Draft 111 of the portfolio. Not the live site.</p>
        <p>Inline reveals after Codrops InlineHoverReveals, MIT.</p>
        <p><a href="#top">Back to the top</a></p>
      </footer>
    </div>
  );
}
