// Draft 137, The wrecker. Variation 1 of the weight family (master: the sling). The scenes are liabru/matter-js examples/wreckingBall.js (MIT) drawn as DOM (see Wreck.tsx):
// a heavy yellow block with his name swings through a wall that says KEEP IT SHORT, and then the page is long on purpose.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import '@fontsource-variable/big-shoulders-display';
import '@fontsource-variable/instrument-sans/index.css';
import './wrecker.css';
import { ArrowUpRight } from 'lucide-react';
import { AWARDS, COURSES, DEBATE, DISLIKES, FAVOURITES, GITHUB, HONORS, LIKES, LINKS, NOW, PERSON, RESEARCH, WORK } from '@/content';
import { useVersion } from '@/lib/version';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { still } from '@/lib/utils';
import { Wreck, wall, type Pose } from './Wreck';
import { heroPlan, lanePlan, lastPlan } from './plans';

const paper = RESEARCH[0];
const wess = RESEARCH[1];
const NAV = [
  ['about', 'About', false],
  ['debate', 'Debate', true],
  ['research', 'Research', false],
  ['work', 'Work', true],
  ['today', 'Today', true],
  ['github', 'GitHub', false],
  ['record', 'Record', false],
  ['contact', 'Contact', true],
] as const;
// The honours as a wall in running bond: rows of two, every other row set half a block over.
const BOND = [0, 2, 4, 6, 8].map((i) => HONORS.slice(i, i + 2));

const Out = ({ href, children, className = 'wr-link' }: { href: string; children: ReactNode; className?: string }) => (
  <a className={className} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
    {children}
    <ArrowUpRight aria-hidden="true" className="wr-arrow" size={18} strokeWidth={2.25} />
  </a>
);
const Name = () => <span className="wr-name-in"><span>Armaan</span> <span>Seth</span></span>;

export default function WreckerPage() {
  useVersion('wrecker');
  const gh = useGitHub();
  const { notes, loaded } = useNotes();
  const [open, setOpen] = useState<string | null>(null);
  const [gone, setGone] = useState(false);
  const [poses, setPoses] = useState<Pose[] | null>(null);
  const endRef = useRef<HTMLElement>(null);
  const latest = notes[0];
  const earlier = notes.slice(1, 8);
  const commits = gh.activity.slice(0, 8);
  const team = DEBATE.team;

  // The ending reads the wall as it lies each time it comes into view.
  useEffect(() => {
    const el = endRef.current;
    if (!el || still) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && wall.read) setPoses(wall.read()); }, { rootMargin: '200px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="v-wrecker">
      <a className="skip-x" href="#main">Skip to content</a>
      <header className="wr-top">
        <p className="wr-place">{PERSON.home}</p>
        <nav aria-label="Sections">
          <ul>
            {NAV.map(([id, label, phone]) => (
              <li key={id} className={phone ? undefined : 'wr-wide'}><a href={'#' + id}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main">
        {/* 1. The first screen: wreckingBall.js. His name is the weight, the wall is what he gets told. */}
        <section className="wr-hero" aria-label="Opening">
          <div className="wr-intro" data-solid>
            <h1 className="wr-h1">{PERSON.name}</h1>
            <p className="wr-lede">{PERSON.line}</p>
            {!still && <p className="wr-hint">{gone ? 'Reset puts the wall back.' : 'Let go.'}</p>}
          </div>
          <Wreck
            plan={heroPlan}
            mode="live"
            className="wr-scene-hero"
            name={<Name />}
            label="Armaan Seth, a heavy block held back from a wall that says keep it short. Press to let it go; press again to pull it back."
            onLet={setGone}
          >
            <p className="sr-only-x">A wall of letter blocks spells: keep it short.</p>
          </Wreck>
        </section>

        {/* 2. About, long on purpose. */}
        <section className="wr-sec" id="about">
          <div className="wr-wrap wr-about">
            <h2 className="wr-kicker">About, at length</h2>
            <div className="wr-long">
              {PERSON.about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <p className="wr-aside">{PERSON.aside}</p>
          </div>
        </section>

        {/* 3. Debate: the two titles at the size of the wall. */}
        <section className="wr-sec wr-sec-ink" id="debate">
          <div className="wr-wrap">
            <h2 className="wr-kicker">Debate</h2>
            <ul className="wr-wins">
              {DEBATE.wins.map((w) => (
                <li key={w.where}>
                  <p className="wr-win-title">{w.title}</p>
                  <p className="wr-win-event">{w.event}</p>
                  <p className="wr-win-where">{w.where}, {w.when}</p>
                </li>
              ))}
            </ul>
            <div className="wr-debate-after">
              <div className="wr-next">
                <h3 className="wr-h3">Up next</h3>
                <ul>
                  {DEBATE.next.map((n) => (
                    <li key={n.where}><span className="wr-next-where">{n.where}</span><span>{n.event}</span></li>
                  ))}
                </ul>
              </div>
              <div className="wr-team">
                <h3 className="wr-team-name">{team.name}</h3>
                <p className="wr-role">{team.role}</p>
                <p className="wr-team-line">{team.line}</p>
                <p className="wr-team-record">{team.record}</p>
                <Out href={team.href}>skeptical.pages.dev</Out>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Research: the whole title, the whole abstract. */}
        <section className="wr-sec" id="research">
          <div className="wr-wrap wr-research">
            <h2 className="wr-kicker">Research</h2>
            <h3 className="wr-title">{paper.title}</h3>
            <p className="wr-paper-meta">{paper.status}. {paper.pages} pages.</p>
            <p className="wr-abstract">{paper.abstract}</p>
            <div className="wr-paper-side">
              <h4 className="wr-h3">Keywords</h4>
              <ul className="wr-keys">{paper.keywords!.map((k) => <li key={k}>{k}</li>)}</ul>
              <h4 className="wr-h3">Read it</h4>
              <ul className="wr-links">
                {paper.links.map((l) => <li key={l.label}><Out href={l.href}>{l.label}</Out></li>)}
              </ul>
            </div>
            <ol className="wr-rungs" aria-label="The three ladders it follows">
              {paper.ladders!.map((r) => (
                <li key={r.who}>
                  <span className="wr-rung-when">{r.when}</span>
                  <span className="wr-rung-who">{r.who}</span>
                  <span className="wr-rung-where">{r.where}</span>
                </li>
              ))}
            </ol>
            <div className="wr-wess">
              <h3 className="wr-wess-h">{wess.short}</h3>
              <p className="wr-wess-meta">{wess.status}</p>
              <p>{wess.abstract}</p>
            </div>
          </div>
        </section>

        {/* 5. Work: eight screenshots, full width, one after another. */}
        <section className="wr-sec" id="work">
          <div className="wr-wrap">
            <h2 className="wr-kicker">Work, all eight</h2>
            <ol className="wr-work">
              {WORK.map((w, i) => (
                <li key={w.slug}>
                  <img className="wr-work-img" src={import.meta.env.BASE_URL + w.img} alt={`Screenshot of ${w.name}`} width={1200} height={750} loading="lazy" decoding="async" />
                  <div className="wr-work-text">
                    <p className="wr-work-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="wr-work-name">{w.name}</h3>
                    <div className="wr-work-body">
                      <p className="wr-kind">{w.kind}</p>
                      <p className="wr-work-line">{w.line}</p>
                      <p className="wr-stack">{w.stack}</p>
                      {w.href ? <Out href={w.href}>Open it</Out> : <p className="wr-nolink">No public link</p>}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. Today: the note in full, never cut. */}
        <section className="wr-sec wr-sec-ink" id="today">
          <div className="wr-wrap wr-today">
            <div className="wr-today-head">
              <h2 className="wr-kicker">Today</h2>
              {latest && <p className="wr-date"><time dateTime={latest.date}>{formatDate(latest.date)}</time></p>}
            </div>
            <article className="wr-note">
              {latest
                ? latest.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)
                : <p>{loaded ? 'Nothing posted yet.' : 'Fetching the note.'}</p>}
            </article>
            {earlier.length > 0 && (
              <div className="wr-earlier">
                <h3 className="wr-h3">Earlier</h3>
                <ul>
                  {earlier.map((n) => {
                    const on = open === n.date;
                    return (
                      <li key={n.date} className={on ? 'is-open' : undefined}>
                        <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : n.date)}>
                          <time dateTime={n.date}>{formatDate(n.date, { day: 'numeric', month: 'long' })}</time>
                          <span className="wr-peek">{on ? 'Close' : 'Read'}</span>
                        </button>
                        {on && <div className="wr-earlier-body">{n.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* 7. Live from GitHub */}
        <section className="wr-sec" id="github">
          <div className="wr-wrap wr-gh">
            <div className="wr-gh-head">
              <h2 className="wr-kicker">Live from GitHub</h2>
              {gh.live && gh.commitsThisMonth != null && gh.commitsThisMonth > 0 && (
                <p className="wr-gh-count">{gh.commitsThisMonth} commits this month</p>
              )}
              <Out href={GITHUB.href}>github.com/{GITHUB.user}</Out>
            </div>
            {commits.length > 0 && (
              <ol className="wr-commits" aria-label="Recent commits, newest on top">
                {commits.map((c, i) => (
                  <li key={c.href + i}>
                    <a href={c.href} target="_blank" rel="noreferrer">
                      <span className="wr-commit-msg">{c.message}</span>
                      <span className="wr-commit-meta">{c.repo}, {ago(c.at)}</span>
                    </a>
                  </li>
                ))}
              </ol>
            )}
            <ul className="wr-repos">
              {gh.repos.slice(0, 6).map((r) => (
                <li key={r.name}>
                  <a href={r.href} target="_blank" rel="noreferrer">
                    <span className="wr-repo-name">{r.name}</span>
                    {r.description && <span className="wr-repo-desc">{r.description}</span>}
                    {r.language && <span className="wr-repo-lang">{r.language}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8. Now */}
        <section className="wr-sec" id="now">
          <div className="wr-wrap wr-now">
            <h2 className="wr-kicker">Now</h2>
            <p className="wr-status">{NOW.status}</p>
            <div className="wr-reading">
              <h3 className="wr-h3">{NOW.reading.title}</h3>
              <p>{NOW.reading.body}</p>
              <ul className="wr-shelves">{NOW.reading.shelves.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div className="wr-club">
              <h3 className="wr-h3">{NOW.club.title}</h3>
              <p>{NOW.club.body}</p>
            </div>
          </div>
        </section>

        {/* 9. Record: a wall of ten that the weight swings past and never touches. */}
        <section className="wr-sec wr-record-sec" id="record">
          <div className="wr-wrap wr-record">
            <h2 className="wr-kicker">Record, every honour</h2>
            <div className="wr-record-body">
              <Wreck plan={lanePlan} mode="free" className="wr-lane" name={<Name />} />
              <ol className="wr-bond">
                {BOND.map((row, i) => (
                  <li key={i} className="wr-bond-row">
                    <ul>
                      {row.map((h) => (
                        <li key={h.what} className={h.what.startsWith('Champion') ? 'is-title' : undefined}>
                          <span className="wr-honor">{h.what}</span>
                          <span className="wr-honor-detail">{h.detail}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
            <ul className="wr-certs">
              {AWARDS.map((a) => (
                <li key={a.site}>
                  <a href={a.href} target="_blank" rel="noreferrer">
                    <img src={import.meta.env.BASE_URL + a.img} alt={`WD Awards certificate for ${a.site}`} loading="lazy" />
                    <span className="wr-cert-site">{a.site}</span>
                    <span className="wr-cert-note">{a.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 10. Off the record */}
        <section className="wr-sec" id="off">
          <div className="wr-wrap wr-off">
            <h2 className="wr-kicker">Off the record</h2>
            <div>
              <h3 className="wr-h3">Likes</h3>
              <ul>{LIKES.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h3 className="wr-h3">Cannot stand</h3>
              <ul>{DISLIKES.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h3 className="wr-h3">Favourites</h3>
              <ul>{FAVOURITES.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h3 className="wr-h3">Courses</h3>
              <ul>{COURSES.map((c) => <li key={c.title}><b>{c.provider}, {c.title}</b> {c.note}</li>)}</ul>
            </div>
          </div>
        </section>

        {/* 11. The ending: the weight hangs still, the letters lie where they fell. */}
        <section className="wr-end" id="contact" ref={endRef}>
          <Wreck plan={lastPlan} mode="rest" className="wr-scene-end" name={<Name />} poses={poses}>
            <h2 className="wr-end-h" data-solid>Contact</h2>
          </Wreck>
          <div className="wr-wrap">
            <ul className="wr-contact">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <span className="wr-contact-label">{l.label}</span>
                  {l.href ? <Out href={l.href} className="wr-contact-link">{l.value}</Out> : <span className="wr-contact-link">{l.value}</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="wr-foot">
        <div className="wr-wrap">
          <p>Draft 137 of the portfolio. Not the live site.</p>
          <p>Physics set-up from the matter-js examples, MIT. Blocks drawn as page elements after danielpetho/fancy, MIT. Set in Big Shoulders Display and Instrument Sans.</p>
          <p><a className="wr-link" href="#main">Back to the top</a></p>
        </div>
      </footer>
    </div>
  );
}
