// Draft 136, The sling. Master of the weight family. The scenes are liabru/matter-js examples/slingshot.js (MIT) drawn as DOM (see Sling.tsx);
// every block is his own type or one of his own screenshots. To art-direct a variation: the tokens at the top of sling.css, STAGE in plans.tsx, and the section order below.
import { useState, type ReactNode } from 'react';
import '@fontsource/anton/400.css';
import '@fontsource-variable/hanken-grotesk/wght.css';
import './sling.css';
import { ArrowUpRight } from 'lucide-react';
import antonUrl from '@fontsource/anton/files/anton-latin-400-normal.woff2?url';
import { AWARDS, CHAPTERS, COURSES, DEBATE, DISLIKES, FAVOURITES, GITHUB, HONORS, LIKES, LINKS, NOW, PERSON, RESEARCH, WORK } from '@/content';
import { useVersion } from '@/lib/version';
import { useGitHub, ago } from '@/lib/github';
import { useNotes, formatDate } from '@/lib/notes';
import { still } from '@/lib/utils';
import { Sling } from './Sling';
import { heroPlan, lastPlan, towerPlan, wallPlan } from './plans';

// Anton with its line box trimmed to the capitals, so a word fills its block and tight stacks never collide.
if (typeof document !== 'undefined' && 'FontFace' in window) {
  const ff = new FontFace('Sling Anton', `url(${antonUrl}) format("woff2")`, { ascentOverride: '88%', descentOverride: '9%', lineGapOverride: '0%' });
  document.fonts.add(ff);
  ff.load().catch(() => { /* falls back to Anton */ });
}

const paper = RESEARCH[0];
const wess = RESEARCH[1];
const chapter = (id: string) => CHAPTERS.find((c) => c.id === id)!;
const clip = (t: string, n = 84) => (t.length <= n ? t : t.slice(0, t.lastIndexOf(' ', n)) + ' ...');
const NAV = [
  ['debate', 'Debate', true],
  ['research', 'Research', false],
  ['work', 'Work', true],
  ['today', 'Today', true],
  ['github', 'GitHub', false],
  ['record', 'Record', false],
  ['contact', 'Contact', true],
] as const;
// The honours as a pyramid: one, two, three, four.
const ROWS = [HONORS.slice(0, 1), HONORS.slice(1, 3), HONORS.slice(3, 6), HONORS.slice(6, 10)];

const Out = ({ href, children, className = 'sl-link' }: { href: string; children: ReactNode; className?: string }) => (
  <a className={className} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
    {children}
    <ArrowUpRight aria-hidden="true" className="sl-arrow" size={18} strokeWidth={2.25} />
  </a>
);

export default function SlingPage() {
  useVersion('sling');
  const gh = useGitHub();
  const { notes, loaded } = useNotes();
  const [open, setOpen] = useState<string | null>(null);
  const [flat, setFlat] = useState(false);
  const latest = notes[0];
  const earlier = notes.slice(1, 7);
  const commits = gh.activity.slice(0, 8);
  const team = DEBATE.team;

  return (
    <div className="v-sling">
      <a className="skip-x" href="#main">Skip to content</a>
      <header className="sl-top">
        <p className="sl-place">{PERSON.home}</p>
        <nav aria-label="Sections">
          <ul>
            {NAV.map(([id, label, phone]) => (
              <li key={id} className={phone ? undefined : 'sl-wide'}><a href={'#' + id}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main">
        {/* 1. The first screen: slingshot.js, with his dislikes on the blocks. */}
        <section className="sl-stage sl-stage-hero" aria-label="Opening">
          <div className="sl-intro" data-solid>
            <h1 className="sl-name">{PERSON.name}</h1>
            <p className="sl-lede">{PERSON.line}</p>
            {!still && <p className="sl-hint">Pull the question back. Let go.</p>}
          </div>
          <Sling
            plan={heroPlan}
            label="It flies at two stacks of blocks."
            sr={`On the blocks, things he cannot stand: ${DISLIKES.slice(1).join('. ')}.`}
          />
        </section>

        {/* 2. About */}
        <section className="sl-sec" id="about">
          <div className="sl-wrap sl-about">
            <h2 className="sl-three">
              {PERSON.short.map((w) => <span className="sl-brick" key={w}>{w}</span>)}
            </h2>
            <div className="sl-prose">
              {PERSON.about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="sl-aside">{PERSON.aside}</p>
            </div>
          </div>
        </section>

        {/* 3. Debate: the same sling, and two towers that do not fall. */}
        <section className="sl-stage sl-stage-mid" id="debate">
          <div className="sl-intro" data-solid>
            <h2 className="sl-h2">{chapter('debate').title}</h2>
            <p className="sl-hint">{still ? 'Two towers. They stand.' : 'Try it. These two do not fall.'}</p>
          </div>
          <Sling plan={towerPlan} label="It bounces off the two championship towers." />
        </section>
        <section className="sl-sec sl-sec-after" aria-label="Up next, and the team">
          <div className="sl-wrap sl-debate">
            <div className="sl-next">
              <h3 className="sl-h3">Up next</h3>
              <ul className="sl-open">
                {DEBATE.next.map((n) => (
                  <li key={n.where} className="sl-open-brick">
                    <span className="sl-open-where">{n.where}</span>
                    <span className="sl-open-event">{n.event}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sl-team">
              <h3 className="sl-team-name">{team.name}</h3>
              <p className="sl-role">{team.role}</p>
              <p className="sl-team-line">{team.line}</p>
              <p className="sl-team-record">{team.record}</p>
              <Out href={team.href}>skeptical.pages.dev</Out>
            </div>
          </div>
        </section>

        {/* 4. Research */}
        <section className="sl-sec" id="research">
          <div className="sl-wrap sl-research">
            <h2 className="sl-h2 sl-research-h">Research</h2>
            <div className="sl-paper">
              <p className="sl-paper-short">{paper.short}</p>
              <p className="sl-paper-meta">{paper.status}. {paper.pages} pages.</p>
            </div>
            <div className="sl-paper-body">
              <h3 className="sl-title">{paper.title}</h3>
              <p className="sl-abstract">{paper.abstract}</p>
              <h4 className="sl-h3">Keywords</h4>
              <p className="sl-keys">{paper.keywords!.join(' / ')}</p>
              <ul className="sl-links">
                {paper.links.map((l) => <li key={l.label}><Out href={l.href}>{l.label}</Out></li>)}
              </ul>
            </div>
            <div className="sl-rungs-box">
              <h4 className="sl-h3">The three ladders it follows</h4>
              <ol className="sl-rungs">
                {[...paper.ladders!].reverse().map((r) => (
                  <li key={r.who}>
                    <span className="sl-rung-who">{r.who}</span>
                    <span className="sl-rung-when">{r.when}</span>
                    <span className="sl-rung-where">{r.where}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="sl-wess">
              <h3 className="sl-wess-h">{wess.short}</h3>
              <p className="sl-wess-meta">{wess.status}</p>
              <p>{wess.abstract}</p>
            </div>
          </div>
        </section>

        {/* 5. Work: stack.js, eight cards, then the details in a running bond. */}
        <section className="sl-stage sl-stage-mid" id="work">
          <div className="sl-intro" data-solid>
            <h2 className="sl-h2">{chapter('builds').title}</h2>
            <p className="sl-hint">{still ? 'A wall of eight.' : 'A wall of eight. Knock it down.'}</p>
          </div>
          <Sling plan={wallPlan} label="It knocks down a wall of eight project cards, which stands back up." />
        </section>
        <section className="sl-sec sl-sec-after" aria-label="The eight projects">
          <div className="sl-wrap">
            <ol className="sl-bond">
              {WORK.map((w) => (
                <li key={w.slug}>
                  <img className="sl-work-img" src={import.meta.env.BASE_URL + w.img} alt={`Screenshot of ${w.name}`} width={1200} height={750} loading="lazy" decoding="async" />
                  <div className="sl-work-text">
                    <h3 className="sl-work-name">{w.name}</h3>
                    <p className="sl-kind">{w.kind}</p>
                    <p className="sl-work-line">{w.line}</p>
                    <p className="sl-stack">{w.stack}</p>
                    {w.href ? <Out href={w.href}>Open it</Out> : <p className="sl-nolink">No public link</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. Today */}
        <section className="sl-sec" id="today">
          <div className="sl-wrap sl-today">
            <div className="sl-today-head">
              <h2 className="sl-h2">Today</h2>
              {latest && <p className="sl-date"><time dateTime={latest.date}>{formatDate(latest.date)}</time></p>}
              <div className="sl-rest" aria-hidden="true"><span>?</span></div>
            </div>
            <div className="sl-today-main">
              <article className="sl-note">
                {latest
                  ? latest.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)
                  : <p className="sl-note-wait">{loaded ? 'Nothing posted yet.' : 'Fetching the note.'}</p>}
              </article>
              {earlier.length > 0 && (
                <>
                  <h3 className="sl-h3 sl-earlier-h">Earlier</h3>
                  <ul className="sl-earlier">
                    {earlier.map((n) => {
                      const on = open === n.date;
                      return (
                        <li key={n.date} className={on ? 'is-open' : undefined}>
                          <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : n.date)}>
                            <time dateTime={n.date}>{formatDate(n.date, { day: 'numeric', month: 'long' })}</time>
                            {!on && <span className="sl-peek">{clip(n.body[0])}</span>}
                          </button>
                          {on && <div className="sl-earlier-body">{n.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>}
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </div>
          </div>
        </section>

        {/* 7. Live from GitHub */}
        <section className="sl-sec" id="github">
          <div className="sl-wrap sl-gh">
            <div className="sl-gh-head">
              <h2 className="sl-h2">Live from GitHub</h2>
              {gh.live && gh.commitsThisMonth != null && gh.commitsThisMonth > 0 && (
                <p className="sl-gh-count">{gh.commitsThisMonth} commits this month</p>
              )}
              <Out href={GITHUB.href}>github.com/{GITHUB.user}</Out>
            </div>
            <div className="sl-gh-main">
              {commits.length > 0 && (
                <ol className="sl-commits" aria-label="Recent commits, newest on top">
                  {commits.map((c, i) => (
                    <li key={c.href + i} style={{ marginLeft: `${((i * 37) % 5) * 0.55}rem` }}>
                      <a href={c.href} target="_blank" rel="noreferrer">
                        <span className="sl-commit-msg">{clip(c.message, 70)}</span>
                        <span className="sl-commit-meta">{c.repo}, {ago(c.at)}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              )}
              <ul className="sl-repos">
                {gh.repos.slice(0, 6).map((r) => (
                  <li key={r.name}>
                    <a href={r.href} target="_blank" rel="noreferrer">
                      <span className="sl-repo-name">{r.name}</span>
                      {r.description && <span className="sl-repo-desc">{r.description}</span>}
                      {r.language && <span className="sl-repo-lang">{r.language}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 8. Now */}
        <section className="sl-sec" id="now">
          <div className="sl-wrap sl-now">
            <h2 className="sl-h2">Now</h2>
            <p className="sl-status">{NOW.status}</p>
            <div className="sl-reading">
              <h3 className="sl-h3">{NOW.reading.title}</h3>
              <p>{NOW.reading.body}</p>
              <ul className="sl-shelves">
                {NOW.reading.shelves.map((s) => <li key={s} className="sl-brick">{s}</li>)}
              </ul>
            </div>
            <div className="sl-club">
              <h3 className="sl-h3">{NOW.club.title}</h3>
              <p>{NOW.club.body}</p>
            </div>
          </div>
        </section>

        {/* 9. Record: the ten honours as a pyramid, the two certificates standing beside it. */}
        <section className="sl-sec" id="record">
          <div className="sl-wrap sl-record">
            <h2 className="sl-h2">Record</h2>
            <ol className="sl-pyr">
              {ROWS.map((row, i) => (
                <li key={i} className="sl-pyr-row">
                  <ul>
                    {row.map((h) => (
                      <li key={h.what} className={h.what.startsWith('Champion') ? 'is-ink' : undefined}>
                        <span className="sl-honor">{h.what}</span>
                        <span className="sl-honor-detail">{h.detail}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <ul className="sl-certs">
              {AWARDS.map((a) => (
                <li key={a.site}>
                  <a href={a.href} target="_blank" rel="noreferrer">
                    <img src={import.meta.env.BASE_URL + a.img} alt={`WD Awards certificate for ${a.site}`} loading="lazy" />
                    <span className="sl-cert-site">{a.site}</span>
                    <span className="sl-cert-note">{a.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 10. Off the record */}
        <section className="sl-sec" id="off">
          <div className="sl-wrap sl-off">
            <h2 className="sl-h2">Off the record</h2>
            <div className="sl-off-a">
              <h3 className="sl-h3">Likes</h3>
              <ul>{LIKES.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="sl-off-b">
              <h3 className="sl-h3">Cannot stand</h3>
              <ul>{DISLIKES.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="sl-off-c">
              <h3 className="sl-h3">Favourites</h3>
              <ul>{FAVOURITES.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="sl-off-d">
              <h3 className="sl-h3">Courses</h3>
              <ul>{COURSES.map((c) => <li key={c.title}><b>{c.provider}, {c.title}</b> {c.note}</li>)}</ul>
            </div>
          </div>
        </section>

        {/* 11. The ending: one block left. */}
        <section className="sl-stage sl-stage-last" id="contact">
          <h2 className="sr-only-x">Contact</h2>
          <div className="sl-intro" data-solid>
            <p className="sl-last-line">{still ? 'One block left.' : flat ? 'Down. Everything is below.' : 'One block left. Knock it flat.'}</p>
          </div>
          <Sling plan={lastPlan} label="It knocks the last block, Contact, flat." onFlat={setFlat} />
          <div className="sl-wrap">
            <ul className="sl-contact">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <span className="sl-contact-label">{l.label}</span>
                  {l.href ? <Out href={l.href} className="sl-contact-link">{l.value}</Out> : <span className="sl-contact-link">{l.value}</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="sl-foot">
        <div className="sl-wrap">
          <p>Draft 136 of the portfolio. Not the live site.</p>
          <p>Physics set-up from the matter-js examples, MIT. Blocks drawn as page elements after danielpetho/fancy, MIT. Set in Anton and Hanken Grotesk.</p>
          <p><a className="sl-link" href="#main">Back to the top</a></p>
        </div>
      </footer>
    </div>
  );
}
