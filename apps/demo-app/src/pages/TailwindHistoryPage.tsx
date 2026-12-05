import { useEffect, type FC } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../contexts/SEOContext';

/**
 * One dated event on the Tailwind CSS timeline.
 */
interface Milestone {
  /** Display date, as precise as the public record allows. */
  date: string;
  /** Short headline for the event. */
  title: string;
  /** What happened and why it mattered. */
  detail: string;
}

/**
 * A named era grouping related milestones.
 */
interface Era {
  /** Era heading. */
  name: string;
  /** Year range shown beside the heading. */
  years: string;
  /** Milestones in chronological order. */
  milestones: Milestone[];
}

/**
 * A person who shaped Tailwind CSS.
 */
interface Person {
  /** Full name. */
  name: string;
  /** Role in the project. */
  role: string;
  /** Main contribution. */
  contribution: string;
}

/**
 * A headline adoption figure.
 */
interface Stat {
  /** Formatted value. */
  value: string;
  /** What the value measures. */
  label: string;
}

/**
 * An external reference supporting the page content.
 */
interface Source {
  /** Link text. */
  label: string;
  /** Absolute URL. */
  href: string;
}

const eras: Era[] = [
  {
    name: 'Origins',
    years: '2017–2019',
    milestones: [
      {
        date: 'November 2017',
        title: 'v0.1.0 released',
        detail:
          'Adam Wathan extracts the utility classes he had been using on side projects into a standalone framework, built with Jonathan Reinink, David Hemphill and Steve Schoger.',
      },
      {
        date: 'May 2019',
        title: 'v1.0',
        detail:
          'The first stable release locks in the utility-first model and the tailwind.config.js customization story.',
      },
    ],
  },
  {
    name: 'Growth',
    years: '2020–2023',
    milestones: [
      {
        date: 'February 2020',
        title: 'Tailwind UI launches',
        detail:
          'A paid library of professionally designed components becomes the business that funds the open-source framework.',
      },
      {
        date: 'November 2020',
        title: 'v2.0',
        detail: 'Adds first-class dark mode, an expanded color palette and many new utilities.',
      },
      {
        date: 'March–April 2021',
        title: 'Just-in-Time engine',
        detail:
          'Styles are generated on demand instead of purged after the fact, so development builds become small and arbitrary values become practical.',
      },
      {
        date: 'December 2021',
        title: 'v3.0',
        detail:
          'JIT becomes the only engine. Arbitrary values and properties work everywhere, and the Play CDN arrives.',
      },
      {
        date: 'December 2023',
        title: 'v3.4',
        detail:
          'The last major v3 feature release adds dynamic viewport units, has-* variants and text-wrap utilities.',
      },
    ],
  },
  {
    name: 'The v4 rewrite',
    years: '2024–2025',
    milestones: [
      {
        date: 'January 2025',
        title: 'v4.0',
        detail:
          'A ground-up rewrite on the Rust-based Oxide engine. Configuration moves into CSS with @theme, content detection becomes automatic, and dedicated Vite and PostCSS plugins replace most setup.',
      },
      {
        date: 'April 2025',
        title: 'v4.1',
        detail: 'Adds text shadows, masks and other utilities long requested by the community.',
      },
      {
        date: '2025',
        title: 'Tailwind UI becomes Tailwind Plus',
        detail: 'The commercial product is renamed and repackaged.',
      },
    ],
  },
  {
    name: 'Disruption and a new home',
    years: '2026',
    milestones: [
      {
        date: 'January 2026',
        title: 'Layoffs',
        detail:
          'Tailwind Labs lets go of three of its four engineers. Usage keeps climbing, but AI coding tools send far fewer developers to the documentation that sold the paid products, and revenue falls by close to 80%.',
      },
      {
        date: 'January 2026',
        title: 'Industry sponsors step in',
        detail:
          'Vercel and Google AI Studio announce sponsorships within days, followed by other companies that depend on Tailwind.',
      },
      {
        date: 'February 2026',
        title: 'v4.2',
        detail:
          'Adds a webpack plugin, more logical-property utilities and new neutral palettes (mauve, olive, mist, taupe).',
      },
      {
        date: 'September 9, 2026',
        title: 'Tailwind Labs joins Shopify',
        detail:
          'The framework stays MIT-licensed and led by the same team. New sign-ups for Tailwind Plus close; existing customers keep access.',
      },
      {
        date: 'November 6, 2026',
        title: 'v4.3.5',
        detail: 'The latest release at the time of writing, and the version TailwindSpark runs on.',
      },
    ],
  },
];

const creators: Person[] = [
  {
    name: 'Adam Wathan',
    role: 'Creator and CEO of Tailwind Labs',
    contribution:
      'Wrote the original framework and remains its lead author, with by far the most commits.',
  },
  {
    name: 'Steve Schoger',
    role: 'Co-creator and designer',
    contribution:
      'Shaped the default design system and co-wrote Refactoring UI, the design book behind much of Tailwind’s taste.',
  },
  {
    name: 'Jonathan Reinink',
    role: 'Co-creator',
    contribution: 'Co-authored the early framework and remains one of its top contributors.',
  },
  {
    name: 'David Hemphill',
    role: 'Co-creator',
    contribution: 'Part of the original four-person team that released Tailwind in 2017.',
  },
  {
    name: 'Robin Malfait',
    role: 'Core engineer',
    contribution:
      'The second-largest contributor, central to the JIT and v4 engines, and lead on Headless UI.',
  },
  {
    name: 'Jordan Pittman and Philipp Spiess',
    role: 'Core engineers',
    contribution: 'Major contributors to the v4 engine, tooling and releases.',
  },
  {
    name: 'Brad Cornes',
    role: 'Tooling engineer',
    contribution: 'Built Tailwind CSS IntelliSense, the editor extension most developers use.',
  },
  {
    name: 'Simon Vrachliotis',
    role: 'Educator',
    contribution: 'Leads Tailwind’s teaching material, screencasts and courses.',
  },
];

const stats: Stat[] = [
  { value: '192M+', label: 'weekly npm downloads of tailwindcss' },
  { value: '~22×', label: 'Bootstrap’s weekly downloads' },
  { value: '99k', label: 'GitHub stars' },
  { value: '#1', label: 'most-used CSS framework, State of CSS 2025' },
];

const prospects: { title: string; detail: string }[] = [
  {
    title: 'Stable, but in new hands',
    detail:
      'The MIT license and continued releases after the Shopify deal make an abrupt change unlikely. The signal to watch is whether release cadence and issue response hold up.',
  },
  {
    title: 'No public roadmap',
    detail:
      'Tailwind Labs has never published a formal roadmap. The only hint about v5 is that it would remove legacy pieces, such as the JavaScript config file, that v4 still supports.',
  },
  {
    title: 'AI is now the main channel',
    detail:
      'Coding assistants and app builders default to Tailwind, which drives adoption but bypasses the docs. Expect more work on output that AI tools generate well, and possibly on Shopify’s commerce use cases.',
  },
  {
    title: 'Native CSS is the real competitor',
    detail:
      'Cascade layers, container queries and nesting keep shrinking the gap a framework fills. Tailwind v4 already leans on these features rather than competing with them.',
  },
];

const sources: Source[] = [
  {
    label: 'Tailwind CSS blog: Tailwind Labs is joining Shopify',
    href: 'https://tailwindcss.com/blog/tailwind-is-joining-shopify',
  },
  {
    label: 'Tailwind CSS releases on GitHub',
    href: 'https://github.com/tailwindlabs/tailwindcss/releases',
  },
  {
    label: 'DevClass: Tailwind Labs lays off 75% of its engineers',
    href: 'https://devclass.com/2026/01/08/tailwind-labs-lays-off-75-percent-of-its-engineers-thanks-to-brutal-impact-of-ai/',
  },
  { label: 'State of CSS 2025: usage', href: 'https://2025.stateofcss.com/en-US/usage/' },
  { label: 'Wikipedia: Tailwind CSS', href: 'https://en.wikipedia.org/wiki/Tailwind_CSS' },
  {
    label: 'npm: tailwindcss download statistics',
    href: 'https://www.npmjs.com/package/tailwindcss',
  },
];

/**
 * Renders the history of Tailwind CSS: milestones, the people behind it and its outlook.
 *
 * @returns Tailwind CSS history page element
 */
export const TailwindHistoryPage: FC = (): React.JSX.Element => {
  const { setSEO } = useSEO();

  useEffect(() => {
    setSEO({
      title: 'Tailwind CSS History - TailwindSpark',
      description:
        'The history of Tailwind CSS from its 2017 release to v4 and Shopify: major milestones, the people who built it, and where it is heading.',
    });
  }, [setSEO]);

  return (
    <div className="bg-surface py-16">
      <div className="container mx-auto max-w-4xl px-4">
        <p className="mb-2 text-sm font-medium tracking-wider text-brand uppercase">Background</p>
        <h1 className="mb-4 text-3xl font-bold text-text md:text-4xl">
          The History of Tailwind CSS
        </h1>
        <p className="mb-10 text-lg text-text-muted">
          Tailwind started in 2017 as one developer’s collection of utility classes. It is now the
          most-used CSS framework, rewritten from the ground up for v4, and since September 2026
          part of Shopify. This page covers how it got here, who built it and what comes next.
        </p>

        {/* By the numbers */}
        <section aria-labelledby="numbers-heading" className="mb-14">
          <h2 id="numbers-heading" className="mb-4 text-2xl font-semibold text-text">
            By the numbers
          </h2>
          <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map(stat => (
              <div
                key={stat.label}
                className="flex flex-col rounded-lg border border-border bg-surface-alt p-4"
              >
                <dt className="text-sm text-text-muted">{stat.label}</dt>
                <dd className="order-first text-2xl font-bold text-brand">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-text-muted">Figures as of December 2026.</p>
        </section>

        {/* Timeline */}
        <section aria-labelledby="milestones-heading" className="mb-14">
          <h2 id="milestones-heading" className="mb-6 text-2xl font-semibold text-text">
            Major milestones
          </h2>
          {eras.map(era => (
            <div key={era.name} className="mb-8">
              <h3 className="mb-4 flex items-baseline gap-3 text-lg font-semibold text-text">
                {era.name}
                <span className="text-sm font-normal text-text-muted">{era.years}</span>
              </h3>
              <ol className="relative ml-2 border-l-2 border-border">
                {era.milestones.map(milestone => (
                  <li key={`${milestone.date}-${milestone.title}`} className="mb-6 ml-6 last:mb-0">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full border-2 border-surface bg-brand"
                    />
                    <time className="text-sm font-medium text-brand">{milestone.date}</time>
                    <h4 className="font-semibold text-text">{milestone.title}</h4>
                    <p className="mt-1 text-text-muted">{milestone.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>

        {/* Creators */}
        <section aria-labelledby="creators-heading" className="mb-14">
          <h2 id="creators-heading" className="mb-4 text-2xl font-semibold text-text">
            Lead creators
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {creators.map(person => (
              <div key={person.name} className="rounded-lg border border-border bg-surface-alt p-5">
                <h3 className="font-semibold text-text">{person.name}</h3>
                <p className="mb-2 text-sm text-brand">{person.role}</p>
                <p className="text-sm text-text-muted">{person.contribution}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Future */}
        <section aria-labelledby="future-heading" className="mb-14">
          <h2 id="future-heading" className="mb-4 text-2xl font-semibold text-text">
            Future prospects
          </h2>
          <div className="space-y-4">
            {prospects.map(item => (
              <div
                key={item.title}
                className="rounded-lg border-l-4 border-brand bg-surface-alt p-5"
              >
                <h3 className="font-semibold text-text">{item.title}</h3>
                <p className="mt-1 text-text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-text-muted">
            For this project, the outlook is good: TailwindSpark already uses v4’s CSS-first
            configuration and the official Vite plugin, which is the direction any v5 is expected to
            take. See it in practice in the{' '}
            <Link to="/design-system" className="font-medium text-brand hover:text-brand-hover">
              component showcase
            </Link>
            .
          </p>
        </section>

        {/* Sources */}
        <section aria-labelledby="sources-heading">
          <h2 id="sources-heading" className="mb-4 text-xl font-semibold text-text">
            Sources
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-sm text-text-muted">
            {sources.map(source => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand hover:text-brand-hover"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
