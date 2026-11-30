// Draft 102: the receipt. One thermal till receipt runs down a red page, printed with his record, paying out of its
// roll as you scroll and folding into a pile. The paper is Paperlab by Noor Mtir (Apache-2.0), kept as its author made it.
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import '@fontsource/ibm-plex-mono/700.css';
import '@fontsource-variable/archivo/wdth.css';
import './receipt.css';
import { AWARDS, CHAPTERS, COURSES, DEBATE, DISLIKES, FAVOURITES, GITHUB, HONORS, LIKES, LINKS, NOW, PERSON, RESEARCH, STATS, WORK } from '@/content';
import { ago, useGitHub } from '@/lib/github';
import { formatDate, useNotes } from '@/lib/notes';
import { isPhone } from '@/lib/utils';
import { useVersion } from '@/lib/version';
import { Paper, supportsWebGL } from './paperlab/paperlab.js';
import { ROLL } from './Stage';

const Stage = lazy(() => import('./Stage'));
const BASE = import.meta.env.BASE_URL;
const paper = RESEARCH[0];
const wess = RESEARCH[1];
const { keywords = [] } = paper;
const chapter = (id: string) => CHAPTERS.find((c) => c.id === id)!;
const host = (href: string) => href.replace(/^https?:\/\//, '').replace(/\/$/, '');
const plain = (s: string) => s.replace(/[“”]/g, '"').replace(/’/g, "'");

/* ── Printing: the till's fixed measure, set in mono ── */
const W = ROLL.chars;
const wrap = (s: string, w = W) => {
  const out: string[] = [];
  let line = '';
  for (const word of plain(s).split(/\s+/)) {
    if (!line) line = word;
    else if ((line + ' ' + word).length <= w) line += ' ' + word;
    else { out.push(line); line = word; }
  }
  if (line) out.push(line);
  return out;
};
const centre = (s: string) => wrap(s).map((l) => ' '.repeat(Math.max(0, Math.floor((W - l.length) / 2))) + l);
/** A line item: the words on the left, his detail where a price would be. */
const item = (left: string, right: string) => {
  const lines = wrap(left);
  const r = plain(right);
  const lastLine = lines[lines.length - 1];
  if (lastLine.length + 1 + r.length <= W) lines[lines.length - 1] = lastLine + ' '.repeat(W - lastLine.length - r.length) + r;
  else lines.push(' '.repeat(Math.max(0, W - r.length)) + r);
  return lines;
};
const RULE = '-'.repeat(W);

const NAV = [['debate', 'Debate'], ['research', 'Research'], ['work', 'Work'], ['today', 'Today'], ['record', 'Record'], ['contact', 'Contact']] as const;
const WORK_ORDER = [...WORK].sort((a, b) => (a.slug === 'lastseen' ? -1 : b.slug === 'lastseen' ? 1 : 0));

function Out({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={href} rel={href.startsWith('http') ? 'noopener' : undefined}>{children}</a>;
}

export default function Receipt() {
  const [phone, setPhone] = useState(isPhone);
  useVersion('receipt', { anchorOffset: useMemo(() => (isPhone() ? -Math.round(window.innerHeight * 0.36) : 0), []) });
  const [webgl] = useState(() => !new URLSearchParams(location.search).has('flat') && supportsWebGL());
  const [fonts, setFonts] = useState(false);
  const [awake, setAwake] = useState(true);
  const [open, setOpen] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  const { notes, loaded } = useNotes();
  const gh = useGitHub();
  const latest = notes[0];
  const shown = notes[open] ?? latest;

  // The whole receipt. Paperlab pays the strip out from the bottom of its printing, so the blocks are stacked
  // newest nearest the roll, the way a till prints: the shop name and the two titles hang furthest out, and
  // Contact is the last length on the roll.
  const text = useMemo(() => {
    const B: string[][] = [];
    B.push([...centre(PERSON.name.toUpperCase()), ...centre(PERSON.line), RULE,
      ...DEBATE.wins.flatMap((w) => [w.title.toUpperCase(), ...item(w.event, ''), ...item(w.where, w.when), ''])]);
    B.push([RULE, ...item(DEBATE.team.name.toUpperCase(), ''), ...wrap(DEBATE.team.role), '', 'UP NEXT',
      ...DEBATE.next.flatMap((n) => item(n.where, n.event.split(' ')[0]))]);
    B.push([RULE, 'RECORD', ...HONORS.slice(2).flatMap((h) => item(h.what, h.detail)), RULE,
      ...STATS.flatMap((s) => item(s.label.toUpperCase(), `${s.to}${s.suffix}`))]);
    B.push([RULE, ...item('GITHUB', host(GITHUB.href).split('/')[1]),
      ...(gh.activity.length ? gh.activity.slice(0, 3).flatMap((a) => item(a.repo, ago(a.at))) : gh.repos.slice(0, 4).flatMap((r) => item(r.name, r.language ?? '')))]);
    B.push(shown
      ? [RULE, ...item('TODAY', formatDate(shown.date, { day: 'numeric', month: 'short', year: 'numeric' })), ...wrap(shown.body[0] ?? '').slice(0, 5)]
      : [RULE, 'TODAY', ...wrap(NOW.status).slice(0, 4)]);
    B.push([RULE, ...wrap(LINKS[0].value), ...wrap(LINKS[2].value), '', ...centre('End of roll'), '']);
    // Fill the strip exactly, so the shop name sits on the tail that is already out. Spare paper is fed between
    // the blocks, with a little left on the core, the glued wrap that never pays out.
    const spare = Math.max(0, ROLL.lines - B.flat().length);
    const core = Math.min(10, spare);
    const gap = Math.floor((spare - core) / (B.length - 1));
    const lines = B.reverse().flatMap((b, i) => (i ? [...Array<string>(gap).fill(''), ...b] : b));
    while (lines.length < ROLL.lines) lines.unshift('');
    return lines.slice(lines.length - ROLL.lines).join('\n');
  }, [gh.activity, gh.repos, shown]);

  // The receipt is printed in Plex Mono: have it ready before the canvas sets type.
  useEffect(() => {
    let live = true;
    const done = () => live && setFonts(true);
    const t = window.setTimeout(done, 1600);
    document.fonts.load('500 20px "IBM Plex Mono"').then(done, done);
    return () => { live = false; window.clearTimeout(t); };
  }, []);

  useEffect(() => {
    const on = () => setPhone(isPhone());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);

  // Rendering stops when the tab is hidden.
  useEffect(() => {
    const set = () => setAwake(!document.hidden);
    document.addEventListener('visibilitychange', set);
    return () => document.removeEventListener('visibilitychange', set);
  }, []);

  return (
    <div className={`v-receipt${webgl ? '' : ' is-plain'}`}>
      <a className="skip-x" href="#main">Skip to content</a>

      {webgl ? (
        <div className="rc-stage" ref={box} aria-hidden="true">
          {fonts && <Suspense fallback={null}><Stage text={text} awake={awake} phone={phone} /></Suspense>}
        </div>
      ) : (
        <div className="rc-stage rc-flat" aria-hidden="true">
          <Paper sheet={{ width: 1, height: 2.6 }} stock="thermal" content={{ type: 'text', text: text.split('\n').slice(0, 30).join('\n') }} />
        </div>
      )}

      <main id="main" className="rc-main">
        {/* ── First screen: the shop name, and the two line items ── */}
        <header className="rc-hero" id="top">
          <div className="rc-l">
            <nav className="rc-nav" aria-label="Sections">
              {NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
            </nav>
            <div className="rc-shop">
              <h1>{PERSON.name}</h1>
              <p className="rc-line">{PERSON.line}</p>
            </div>
          </div>
          <div className="rc-r">
            <ol className="rc-wins" aria-label="Two championships">
              {DEBATE.wins.map((w) => (
                <li key={w.where}>
                  <p className="rc-champ">{w.title}</p>
                  <p className="rc-event">{w.event}</p>
                  <p className="rc-row"><span>{w.where}</span><span>{w.when}</span></p>
                </li>
              ))}
            </ol>
          </div>
        </header>

        {/* ── About ── */}
        <section className="rc-sec rc-about" id="about" aria-labelledby="about-h">
          <div className="rc-l">
            <h2 className="rc-label" id="about-h">About</h2>
            <p className="rc-lead">{PERSON.about[0]}</p>
            <p>{PERSON.about[1]}</p>
            <p className="rc-aside">{PERSON.aside}</p>
          </div>
        </section>

        {/* ── Debate: the team, and what is next ── */}
        <section className="rc-sec rc-debate" id="debate" aria-labelledby="debate-h">
          <div className="rc-r">
            <h2 className="rc-h" id="debate-h">{chapter('debate').title}</h2>
            <article className="rc-slip">
              <p className="rc-label">{DEBATE.team.role}</p>
              <h3>{DEBATE.team.name}</h3>
              <p>{DEBATE.team.line}</p>
              <p className="rc-small">{DEBATE.team.record}</p>
              <Out className="rc-go" href={DEBATE.team.href}>{host(DEBATE.team.href)}</Out>
            </article>
            <div className="rc-next">
              <h3 className="rc-label">Up next</h3>
              <ul>
                {DEBATE.next.map((n) => <li key={n.where} className="rc-row"><strong>{n.where}</strong><span>{n.event}</span></li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Research: the paper itemised, the translation beside it ── */}
        <section className="rc-sec rc-research" id="research" aria-labelledby="research-h">
          <div className="rc-l">
            <h2 className="rc-label" id="research-h">{chapter('research').label}</h2>
            <article className="rc-slip rc-paper">
              <p className="rc-label">{paper.status}. {paper.pages} pages</p>
              <h3>{paper.title}</h3>
              <p>{paper.abstract}</p>
              <h4 className="rc-label">Keywords</h4>
              <ul className="rc-keys">{keywords.map((k) => <li key={k}>{k}</li>)}</ul>
              <ul className="rc-links">
                {paper.links.map((l) => <li key={l.label}><Out href={l.href}><span>{l.label}</span><span>{host(l.href).split('/')[0]}</span></Out></li>)}
              </ul>
            </article>
          </div>
          <div className="rc-r rc-wess">
            <h3>{wess.title}</h3>
            <p className="rc-label">{wess.status}</p>
            <p>{wess.abstract}</p>
          </div>
        </section>

        {/* ── Work: eight gloss prints laid on the red ── */}
        <section className="rc-sec rc-work" id="work" aria-labelledby="work-h">
          <div className="rc-l rc-workhead">
            <h2 className="rc-h" id="work-h">{chapter('builds').title}</h2>
            <p>{chapter('builds').body}</p>
          </div>
          <div className="rc-prints">
            {WORK_ORDER.map((w, i) => (
              <article key={w.slug} id={`work-${w.slug}`} className={`rc-print rc-p${i}`}>
                <img src={BASE + w.img} alt={`${w.name}, a screenshot`} loading="lazy" width="1200" height="660" />
                <div className="rc-cap">
                  <h3>{w.name}</h3>
                  <p className="rc-label">{w.kind}</p>
                  <p>{w.line}</p>
                  <p className="rc-small">{w.stack}</p>
                  {w.href && <Out className="rc-go" href={w.href}>{host(w.href)}</Out>}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Today: the newest dated block ── */}
        <section className="rc-sec rc-today" id="today" aria-labelledby="today-h">
          <div className="rc-r">
            <h2 className="rc-label" id="today-h">Today</h2>
            {latest ? (
              <>
                <p className="rc-date"><time dateTime={shown!.date}>{formatDate(shown!.date)}</time></p>
                {shown!.body.map((p, i) => <p key={i} className="rc-lead">{p}</p>)}
                {notes.length > 1 && (
                  <div className="rc-earlier">
                    <h3 className="rc-label">Earlier slips</h3>
                    <ul>
                      {notes.map((n, i) => (
                        <li key={n.date}>
                          <button type="button" aria-pressed={open === i} onClick={() => setOpen(i)}>
                            <time dateTime={n.date}>{formatDate(n.date)}</time>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <>
                <p className="rc-date">{loaded ? 'Right now' : 'The latest'}</p>
                <p className="rc-lead">{NOW.status}</p>
              </>
            )}
          </div>
        </section>

        {/* ── Live from GitHub: a second block of line items ── */}
        <section className="rc-sec rc-github" id="github" aria-labelledby="github-h">
          <div className="rc-l">
            <h2 className="rc-h" id="github-h">Live from GitHub</h2>
            <div className="rc-slip">
              <p className="rc-label">{gh.live && gh.commitsThisMonth ? `${gh.commitsThisMonth} commits this month` : 'Repositories'}</p>
              {gh.activity.length > 0 && (
                <ol className="rc-items">
                  {gh.activity.slice(0, 6).map((a) => (
                    <li key={a.href + a.at}>
                      <Out href={a.href}>{a.message}</Out>
                      <span className="rc-row"><span>{a.repo}</span><span>{ago(a.at)}</span></span>
                    </li>
                  ))}
                </ol>
              )}
              <ul className="rc-items">
                {gh.repos.slice(0, 6).map((r) => (
                  <li key={r.name}>
                    <span className="rc-row"><Out href={r.href}>{r.name}</Out><span>{r.language ?? ''}</span></span>
                    {r.description && <span className="rc-small">{r.description}</span>}
                  </li>
                ))}
              </ul>
              <Out className="rc-go" href={GITHUB.href}>{host(GITHUB.href)}</Out>
            </div>
          </div>
        </section>

        {/* ── Now ── */}
        <section className="rc-sec rc-now" id="now" aria-labelledby="now-h">
          <div className="rc-r">
            <h2 className="rc-label" id="now-h">Now</h2>
            <p className="rc-lead">{NOW.status}</p>
            <h3>{NOW.reading.title}</h3>
            <p>{NOW.reading.body}</p>
            <ul className="rc-shelves">{NOW.reading.shelves.map((s) => <li key={s}>{s}</li>)}</ul>
            <h3>{NOW.club.title}</h3>
            <p>{NOW.club.body}</p>
          </div>
        </section>

        {/* ── Record: the set piece; the honours as printed lines, the stats as the totals ── */}
        <section className="rc-sec rc-record" id="record" aria-labelledby="record-h">
          <div className="rc-l">
            <h2 className="rc-h" id="record-h">Record</h2>
            <ol className="rc-honors">
              {HONORS.map((h) => <li key={h.what} className="rc-row"><strong>{h.what}</strong><span>{h.detail}</span></li>)}
            </ol>
            <dl className="rc-totals">
              {STATS.map((s) => <div key={s.label} className="rc-row"><dt>{s.label}</dt><dd>{s.to}{s.suffix}</dd></div>)}
            </dl>
          </div>
          <div className="rc-r rc-certs">
            {AWARDS.map((a) => (
              <Out key={a.site} href={a.href} className="rc-cert">
                <img src={BASE + a.img} alt={`Certificate: ${a.site}`} loading="lazy" width="720" height="1018" />
                <strong>{a.site}</strong>
                <span>{a.note}</span>
              </Out>
            ))}
          </div>
        </section>

        {/* ── Off the record ── */}
        <section className="rc-sec rc-off" id="off" aria-labelledby="off-h">
          <div className="rc-l">
            <h2 className="rc-h" id="off-h">Off the record</h2>
            <div className="rc-quad">
              <div><h3 className="rc-label">Likes</h3><ul>{LIKES.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div><h3 className="rc-label">Dislikes</h3><ul>{DISLIKES.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div><h3 className="rc-label">Favourites</h3><ul>{FAVOURITES.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div><h3 className="rc-label">Courses</h3><ul>{COURSES.map((c) => <li key={c.title}>{c.provider}, {c.title}. {c.note}</li>)}</ul></div>
            </div>
          </div>
        </section>

        {/* ── Contact: the last length of the roll ── */}
        <section className="rc-sec rc-contact" id="contact" aria-labelledby="contact-h">
          <div className="rc-r">
            <h2 className="rc-label" id="contact-h">Contact</h2>
            <Out className="rc-mail" href={LINKS[0].href!}>{LINKS[0].value}</Out>
            <dl className="rc-ways">
              {LINKS.slice(1).map((l) => (
                <div key={l.label} className="rc-row">
                  <dt>{l.label}</dt>
                  <dd>{l.href ? <Out href={l.href}>{l.value}</Out> : l.value}</dd>
                </div>
              ))}
            </dl>
            <p className="rc-end">End of roll.</p>
          </div>
        </section>
      </main>

      <footer className="rc-foot">
        <p>Draft 102 of the portfolio. Not the live site.</p>
        <p>Paper by Paperlab, Noor Mtir, Apache-2.0.</p>
        <a href="#top">Back to the top of the roll</a>
      </footer>
    </div>
  );
}
