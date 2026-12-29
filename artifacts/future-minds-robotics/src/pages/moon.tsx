import { ArrowUpRight, MoveRight } from 'lucide-react';
import { Link } from 'wouter';
import moonLogo from '@/assets/programs/moon-base-challenge.png';
import { SectionHeading } from '@/components/section-heading';
import { SiteFrame, useContact } from '@/components/site-frame';
import { composeUrl, donateUrl, placeLine } from '@/data/org';
import { sponsors } from '@/data/sponsors';

const officialChallengeUrl = 'https://moonbasechallenge.org';
const officialTimelineUrl = 'https://moonbasechallenge.org/timeline/';

const facts = [
  { label: 'Season', value: '2026–27' },
  { label: 'Division', value: 'High School' },
  { label: 'Topic', value: 'Power Generation and Storage' },
  { label: 'Status', value: 'Season in progress' },
];

const jumpLinks = [
  { href: '#challenge', label: 'The challenge' },
  { href: '#topic', label: 'Our topic' },
  { href: '#deliverables', label: 'What teams turn in' },
  { href: '#season', label: 'Season calendar' },
  { href: '#team', label: 'Team' },
  { href: '#progress', label: 'Progress' },
  { href: '#support', label: 'Support' },
];

const topics = [
  { name: 'Power Generation and Storage', note: 'Ways to generate, store, and distribute reliable energy.', ours: true },
  { name: 'Construction', note: 'Structures, materials, and building on the lunar surface.', ours: false },
  { name: 'Life-Support Systems', note: 'Air, water, and the systems that make a stay possible.', ours: false },
  { name: 'Surface Mobility', note: 'Ways for people, robots, and cargo to cross the lunar surface.', ours: false },
  { name: 'Communications Networks', note: 'Networks that keep astronauts, equipment, and Earth in touch.', ours: false },
  { name: 'Astronaut Safety', note: 'Hazards, monitoring, and safer work on the Moon.', ours: false },
];

const steps = [
  { label: 'The paper', text: 'Every team writes a Concept Overview Paper of 5 to 7 pages, not counting the cover and the references. It names the topic, explains the problem and the idea, and includes at least one diagram.' },
  { label: 'The pitch', text: 'Teams selected as finalists also submit a recorded video of up to 10 minutes and a slide deck of up to 15 slides.' },
  { label: 'This season', text: 'The 2026–27 season is in progress.' },
];

/**
 * Official NASA Moon Base Challenge dates from moonbasechallenge.org/timeline.
 * NASA notes that dates can change. These are challenge dates, not team results.
 */
const challengeCalendar = [
  { date: 'November 7, 2026', label: 'Registration opens', note: 'Official challenge launch and application window opens.' },
  { date: 'December 3, 2026', label: 'Opening Symposium', note: 'Virtual orientation introducing the challenge technical categories.' },
  { date: 'January 14, 2027', label: 'Mission Briefing 1', note: 'NASA subject-matter briefing on Power Generation and Storage and Communication Networks.' },
  { date: 'January 25, 2027', label: 'STEM Gateway closes', note: 'Deadline for student team applications on NASA STEM Gateway.' },
  { date: 'February 22, 2027', label: 'Project phase due', note: 'Concept Overview Papers submitted through the online portal.' },
  { date: 'March 11, 2027', label: 'Finalists announced', note: 'Phase 1 finalist teams announced for each category and division.' },
  { date: 'April 19, 2027', label: 'Final phase due', note: 'Finalist teams submit the recorded pitch and slide deck.' },
  { date: 'May 6, 2027', label: 'Awards announced', note: 'Closing symposium and award announcement.' },
];

/**
 * Replace these placeholders when the roster is ready.
 * High School Division teams are two to five students, with one adult coach.
 * Do not invent names.
 */
const teamPlaceholders = [
  { role: 'Students', detail: 'Names and roles needed for the two to five students on this team.' },
  { role: 'Adult coach', detail: 'Name needed. High School Division teams have one adult coach.' },
];

/**
 * Replace these placeholders with real photos and captions.
 * The first label is already listed for this team in src/data/teams.ts.
 */
const progressPlaceholders = [
  { label: 'Notes, a sketch, or a build for the power topic', caption: 'Photo needed from the current season.' },
  { label: 'Concept diagram for the paper', caption: 'The Concept Overview Paper includes at least one diagram. Add that figure here when it is ready.' },
  { label: 'Team at work on the Moon Base entry', caption: 'Photo needed of the team working on the 2026–27 entry.' },
];

const moonSponsors = sponsors.filter((sponsor) => sponsor.competition === 'moon-base');

function PlaceholderTag({ children }: { children: string }) {
  return (
    <p className="font-mono-custom text-[10px] tracking-[.14em] text-[hsl(var(--primary-ink))]">
      PLACEHOLDER · {children}
    </p>
  );
}

export default function MoonPage() {
  const openContact = useContact();

  return (
    <SiteFrame>
      <main>
        <section className="noisy relative overflow-hidden bg-[hsl(var(--foreground))] pb-16 pt-32 text-[hsl(var(--card))] sm:pb-20 sm:pt-40" aria-labelledby="moon-hero-title">
          <div className="section-wrap relative grid items-end gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
            <div className="max-w-3xl">
              <p className="font-mono-custom text-[10px] tracking-[.16em] text-[hsl(var(--secondary))]">2026–27 · HIGH SCHOOL DIVISION</p>
              <h1 id="moon-hero-title" className="font-display mt-6 text-balance text-[clamp(3.2rem,7vw,6.2rem)] font-bold leading-[.92] tracking-[-.06em]">
                Power, stored for the long night.
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-[hsl(var(--card)/.85)] sm:text-xl">
                NASA Moon Base Challenge, High School Division, 2026–27. Of the six topics, this team took the first: Power Generation and Storage.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#topic" className="group inline-flex min-h-11 items-center gap-3 rounded-full bg-[hsl(var(--secondary))] px-5 py-3.5 font-semibold text-[hsl(var(--secondary-foreground))] shadow-[4px_4px_0_hsl(var(--primary))] transition-transform hover:-translate-y-1" data-testid="link-hero-topic">
                  See our topic <MoveRight size={18} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a href={officialChallengeUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[hsl(var(--card)/.45)] px-5 py-3 font-semibold text-[hsl(var(--card))] transition-colors hover:bg-[hsl(var(--card)/.08)]" data-testid="link-official-moon-base">
                  Moon Base Challenge site <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <div className="rounded-[1.7rem] border-2 border-[hsl(var(--card)/.2)] bg-[hsl(var(--card)/.07)] p-7">
              <img src={moonLogo} alt="NASA Moon Base Challenge logo" width={140} height={64} className="h-16 w-auto max-w-[140px] rounded-md bg-[hsl(var(--card))] object-contain p-2" />
              <p className="mt-6 font-display text-3xl font-bold tracking-[-.04em]">Future Minds Robotics</p>
              <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--card)/.8)]">{placeLine}. High School Division, 2026–27.</p>
              <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-[hsl(var(--card)/.18)] pt-6">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono-custom text-[10px] tracking-[.14em] text-[hsl(var(--secondary))]">{fact.label.toUpperCase()}</dt>
                    <dd className="mt-2 text-sm font-semibold leading-snug">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <nav className="border-b border-[hsl(var(--foreground)/.12)] bg-[hsl(var(--card))]" aria-label="Moon Base page sections">
          <div className="section-wrap flex flex-wrap gap-2 py-3">
            {jumpLinks.map((link) => (
              <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center rounded-full border border-[hsl(var(--foreground)/.18)] px-4 py-2 text-sm font-semibold hover:bg-[hsl(var(--muted))]">
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        <section id="challenge" className="scroll-mt-28 bg-[hsl(var(--background))] py-20 sm:py-28" aria-labelledby="moon-challenge-title">
          <div className="section-wrap grid gap-10 lg:grid-cols-[11rem_minmax(0,42rem)] lg:gap-16">
            <p className="eyebrow text-[hsl(var(--primary-ink))]">The competition</p>
            <div>
              <h2 id="moon-challenge-title" className="font-display text-4xl font-bold leading-[1] tracking-[-.05em] sm:text-5xl">What the NASA Moon Base Challenge is.</h2>
              <div className="mt-8 max-w-[65ch] space-y-5 text-lg leading-relaxed text-pretty">
                <p>The NASA Moon Base Challenge is a student competition. Students design an idea for one part of a base on the Moon. Through the Artemis program, NASA is working toward a lasting stay there: a place where astronauts can live and work, do research, test new technology in a harsh environment, and prepare for travel farther into space.</p>
                <p>High school students and college students compete in separate divisions. This team is in the High School Division for 2026–27. That division is for students in grades 9–12 who have not graduated. A team is two to five students, with one adult coach. The team chooses one of six topics.</p>
                <p>This team chose Power Generation and Storage. That topic covers ways to generate, store, and distribute reliable energy so the base can keep running. On the Moon, light and dark each last about two weeks.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="topic" className="scroll-mt-28 border-y border-[hsl(var(--foreground)/.12)] bg-[hsl(var(--card))] py-20 sm:py-28" aria-labelledby="moon-topic-title">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="Our topic"
              title={<>Power Generation <span className="text-[hsl(var(--primary-ink))]">and Storage.</span></>}
              body="This team took the first of the six challenge topics. The work is about ways to generate, store, and distribute reliable energy so a Moon base can keep running through the long lunar night."
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
              <article className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--primary))] p-7 text-[hsl(var(--primary-foreground))] shadow-[6px_6px_0_hsl(var(--foreground))] sm:p-10">
                <p className="font-mono-custom text-[10px] tracking-[.14em]">01 / OUR TOPIC</p>
                <h3 className="mt-8 font-display text-4xl font-bold leading-[.95] tracking-[-.05em] sm:text-5xl">Keep the base running.</h3>
                <p className="mt-5 max-w-xl text-base leading-relaxed">Ways to generate, store, and distribute reliable energy. On the Moon, light and dark each last about two weeks.</p>
              </article>
              <article className="rounded-[1.7rem] border-2 border-dashed border-[hsl(var(--foreground)/.35)] bg-[hsl(var(--background))] p-7 sm:p-10">
                <PlaceholderTag>CONCEPT SUMMARY</PlaceholderTag>
                <h3 className="mt-6 font-display text-3xl font-bold tracking-[-.04em]">The team’s idea, in a few sentences.</h3>
                <p className="mt-4 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                  Add a short public summary of the Power Generation and Storage concept when the team is ready to share it.
                </p>
              </article>
            </div>

            <div className="mt-16" aria-labelledby="moon-topics-title">
              <h3 id="moon-topics-title" className="font-display text-3xl font-bold tracking-[-.04em]">One topic per team.</h3>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">These are the six topics in the challenge. This team took the first.</p>
              <ol className="mt-8 grid gap-4 md:grid-cols-2">
                {topics.map((topic, index) => (
                  <li
                    key={topic.name}
                    className={`rounded-[1.4rem] border-2 p-6 ${topic.ours ? 'border-[hsl(var(--foreground))] bg-[hsl(var(--secondary))] shadow-[5px_5px_0_hsl(var(--foreground))]' : 'border-[hsl(var(--foreground)/.14)] bg-[hsl(var(--background))]'}`}
                  >
                    <p className="font-mono-custom text-[10px] tracking-[.14em] text-[hsl(var(--primary-ink))]">0{index + 1}{topic.ours ? ' / OUR TOPIC' : ''}</p>
                    <p className="mt-3 font-display text-2xl font-bold tracking-[-.04em]">{topic.name}</p>
                    <p className={`mt-2 text-sm leading-relaxed ${topic.ours ? 'text-[hsl(var(--foreground))]' : 'text-[hsl(var(--muted-foreground))]'}`}>{topic.note}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-8 font-mono-custom text-[10px] tracking-[.14em]" data-testid="text-status-moon-base">SEASON IN PROGRESS</p>
            </div>
          </div>
        </section>

        <section id="deliverables" className="scroll-mt-28 bg-[hsl(var(--background))] py-20 sm:py-28" aria-labelledby="moon-entry-title">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="What teams turn in"
              title="A paper, and a pitch for finalists."
              body="The High School Division entry starts with a Concept Overview Paper. Finalists also submit a recorded pitch and a slide deck."
            />
            <ol className="mt-12 divide-y divide-[hsl(var(--foreground)/.12)] border-y border-[hsl(var(--foreground)/.12)]">
              {steps.map((step, index) => (
                <li key={step.label} className="grid gap-3 py-7 md:grid-cols-[10rem_1fr] md:gap-10">
                  <p className="font-mono-custom text-[10px] tracking-[.14em] text-[hsl(var(--primary-ink))]">0{index + 1} / {step.label.toUpperCase()}</p>
                  <div>
                    <h3 className="font-display text-3xl font-bold tracking-[-.04em]">{step.label}</h3>
                    <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-pretty">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="season" className="scroll-mt-28 bg-[hsl(var(--foreground))] py-20 text-[hsl(var(--card))] sm:py-28" aria-labelledby="moon-season-title">
          <div className="section-wrap">
            <SectionHeading
              light
              eyebrow="Season calendar"
              title="The challenge dates, in order."
              body="These dates come from the official NASA Moon Base Challenge timeline. NASA notes that dates can change. This list is the official challenge calendar."
            />
            <ol className="mt-12 divide-y divide-[hsl(var(--card)/.16)] border-y border-[hsl(var(--card)/.16)]">
              {challengeCalendar.map((item, index) => (
                <li key={item.label} className="grid gap-3 py-6 md:grid-cols-[4rem_14rem_1fr] md:items-baseline md:gap-8">
                  <p className="font-mono-custom text-[10px] tracking-[.14em] text-[hsl(var(--secondary))]">0{index + 1}</p>
                  <p className="font-semibold">{item.date}</p>
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-[-.04em]">{item.label}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[hsl(var(--card)/.8)]">{item.note}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm">
              <a href={officialTimelineUrl} target="_blank" rel="noreferrer" className="font-semibold underline decoration-[hsl(var(--secondary))] underline-offset-4" data-testid="link-official-moon-timeline">
                Official challenge timeline
              </a>
            </p>
            <div className="mt-12 rounded-[1.7rem] border-2 border-dashed border-[hsl(var(--card)/.35)] p-7">
              <p className="font-mono-custom text-[10px] tracking-[.14em] text-[hsl(var(--secondary))]">PLACEHOLDER · TEAM MILESTONES</p>
              <h3 className="mt-4 font-display text-3xl font-bold tracking-[-.04em]">Internal dates for this team.</h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[hsl(var(--card)/.8)]">
                Add the team’s own working dates here when they are ready to publish, such as a draft review or a paper deadline the team set for itself. Leave this block out if those dates should stay private.
              </p>
            </div>
          </div>
        </section>

        <section id="team" className="paper-grid scroll-mt-28 py-20 sm:py-28" aria-labelledby="moon-team-title">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="Team"
              title="Two to five students, and one adult coach."
              body="That is the High School Division team size. Names for this Moon Base team are not listed on the site yet."
            />
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
              {teamPlaceholders.map((member) => (
                <li key={member.role} className="rounded-[1.7rem] border-2 border-dashed border-[hsl(var(--foreground)/.35)] bg-[hsl(var(--card))] p-7">
                  <PlaceholderTag>ROSTER</PlaceholderTag>
                  <h3 className="mt-6 font-display text-3xl font-bold tracking-[-.04em]">{member.role}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{member.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="progress" className="scroll-mt-28 bg-[hsl(var(--background))] py-20 sm:py-28" aria-labelledby="moon-progress-title">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="Progress"
              title="Design notes, diagrams, and photos."
              body="This team does not have public Moon Base photos on the site yet. The frames below are ready for notes, a diagram, and a team photo."
            />
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {progressPlaceholders.map((item) => (
                <li key={item.label}>
                  <figure className="overflow-hidden rounded-[1.7rem] border-2 border-dashed border-[hsl(var(--foreground)/.35)] bg-[hsl(var(--card))]">
                    <div className="flex aspect-[4/3] items-end bg-[hsl(var(--muted))] p-5">
                      <figcaption className="text-sm leading-snug">Photo needed: {item.label}</figcaption>
                    </div>
                    <div className="p-5">
                      <PlaceholderTag>PHOTO</PlaceholderTag>
                      <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{item.caption}</p>
                    </div>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="support" className="scroll-mt-28 border-t border-[hsl(var(--foreground)/.12)] bg-[hsl(var(--card))] py-20 sm:py-28" aria-labelledby="moon-support-title">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="Support"
              title="Sponsors, donations, and questions."
              body="Bioenno Power is listed as a Moon Base sponsor. Donations go through Hack Club Bank for Future Minds Robotics."
            />
            <div className="mt-12">
              <h3 className="font-display text-3xl font-bold tracking-[-.04em]">Moon Base sponsors</h3>
              {moonSponsors.length > 0 ? (
                <ul className="mt-8 flex flex-wrap gap-6">
                  {moonSponsors.map((sponsor) => {
                    const dark = sponsor.surface === 'dark';
                    return (
                      <li key={sponsor.href}>
                        <a
                          href={sponsor.href}
                          target="_blank"
                          rel="noreferrer"
                          data-testid={`link-sponsor-${sponsor.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`}
                          className={`flex w-full max-w-sm flex-col items-start gap-3 rounded-[1.4rem] border-2 border-[hsl(var(--foreground))] px-5 py-5 shadow-[6px_6px_0_hsl(var(--foreground))] sm:w-80 ${dark ? 'bg-[hsl(var(--foreground))]' : 'bg-[hsl(var(--card))]'}`}
                        >
                          <img src={sponsor.logoSrc} alt={sponsor.alt} className="h-12 w-auto max-w-full object-contain object-left" />
                          <span className={`text-sm ${dark ? 'text-[hsl(var(--card)/.8)]' : 'text-[hsl(var(--muted-foreground))]'}`}>{sponsor.name}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-[hsl(var(--muted-foreground))]">No Moon Base sponsors are listed yet.</p>
              )}
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              <a href={donateUrl} target="_blank" rel="noreferrer" className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--primary))] p-7 text-[hsl(var(--primary-foreground))] shadow-[6px_6px_0_hsl(var(--foreground))]" data-testid="link-moon-donate">
                <p className="font-display text-3xl font-bold tracking-[-.04em]">Donate to the team</p>
                <p className="mt-3 text-sm leading-relaxed">Donations go to The Hack Foundation for Future Minds Robotics.</p>
              </a>
              <button type="button" onClick={() => openContact('contact')} className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--secondary))] p-7 text-left shadow-[6px_6px_0_hsl(var(--foreground))]" data-testid="button-moon-sponsor">
                <p className="font-display text-3xl font-bold tracking-[-.04em]">Ask about sponsoring</p>
                <p className="mt-3 text-sm leading-relaxed">Open a note about supporting the Moon Base team.</p>
              </button>
              <Link href="/sponsors" className="rounded-[1.7rem] border-2 border-[hsl(var(--foreground))] bg-[hsl(var(--background))] p-7 shadow-[6px_6px_0_hsl(var(--foreground))]" data-testid="link-moon-sponsors-page">
                <p className="font-display text-3xl font-bold tracking-[-.04em]">See all sponsors</p>
                <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">Sponsors are listed by competition.</p>
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[hsl(var(--secondary))] py-20 sm:py-28">
          <div className="section-wrap">
            <h2 className="font-display max-w-4xl text-balance text-5xl font-bold leading-[.92] tracking-[-.07em] sm:text-7xl">Ask about the Moon Base team.</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">Email Future Minds Robotics, or read the official challenge site.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={composeUrl('Moon Base Challenge')} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[hsl(var(--foreground))] px-6 py-4 font-semibold text-[hsl(var(--card))] shadow-[5px_5px_0_hsl(var(--primary))] transition-transform hover:-translate-y-1" data-testid="button-moon-closing-contact">
                Email the team <ArrowUpRight size={17} />
              </a>
              <a href={officialChallengeUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[hsl(var(--foreground))] px-6 py-4 font-semibold">
                Official challenge site <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
