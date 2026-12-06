import { useEffect, useState, type FC } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../contexts/SEOContext';

/**
 * A styling approach compared on this page.
 */
interface Approach {
  /** Stable identifier used for anchors and keys. */
  id: string;
  /** Display name. */
  name: string;
  /** Representative packages or variants. */
  examples: string;
  /** Category label. */
  category: string;
  /** One-paragraph summary. */
  summary: string;
  /** Strengths. */
  pros: string[];
  /** Weaknesses. */
  cons: string[];
  /** When this is the better choice. */
  chooseWhen: string;
}

/**
 * Weekly npm downloads for one package.
 */
interface DownloadStat {
  /** npm package name. */
  pkg: string;
  /** Downloads in the week 2026-11-28 to 2026-12-04. */
  downloads: number;
}

/**
 * A project scenario with a recommended approach.
 */
interface Scenario {
  /** Stable identifier. */
  id: string;
  /** Short chip label. */
  label: string;
  /** Recommended approach. */
  pick: string;
  /** Whether Tailwind is the recommendation. */
  tailwindFits: boolean;
  /** Reasoning. */
  why: string;
}

const tailwind: Approach = {
  id: 'tailwind',
  name: 'Tailwind CSS',
  examples: 'tailwindcss v4, often with shadcn/ui, Headless UI or daisyUI',
  category: 'Utility-first CSS',
  summary:
    'You style elements by composing small, single-purpose classes directly in markup (flex, gap-4, text-sm, hover:bg-brand). A build step scans your files and generates only the CSS you use. Since v4 the theme is configured in CSS with @theme, and the engine is written in Rust.',
  pros: [
    'Styles live next to the markup, so you rarely switch files or invent class names.',
    'A shared scale for spacing, colour and type keeps teams visually consistent by default.',
    'CSS output stays small and stops growing once the utility set is covered, however large the app gets.',
    'No runtime: it emits a static stylesheet, so it works with React Server Components, static sites and any framework.',
    'Responsive, dark-mode and state variants (md:, dark:, hover:, focus-visible:) are written inline, not in separate media-query blocks.',
    'The largest ecosystem: component kits, IntelliSense, a Prettier plugin, and AI tools generate it fluently.',
  ],
  cons: [
    'Long class lists can make markup hard to read, especially for complex interactive states.',
    'Learning curve for the vocabulary, and it can hide CSS fundamentals from beginners.',
    'Without discipline, repeated class strings spread across components instead of being extracted.',
    'Dynamic values must be complete class names at build time; string-built classes are not detected.',
    'Gives you no ready-made components: you design them or adopt a kit.',
    'Default palettes are recognisable; un-customised sites (and AI output) can look alike.',
  ],
  chooseWhen:
    'Component-based apps (React, Vue, Svelte, Astro) where a team owns its design, wants consistency without a heavy design-system build, and values fast iteration.',
};

const competitors: Approach[] = [
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    examples: 'bootstrap 5.3 (v6 in alpha)',
    category: 'Component framework',
    summary:
      'Pre-built, styled components (navbar, modal, card, form controls) plus a grid and utilities, customised through Sass variables or CSS custom properties. Bootstrap 6 entered alpha in late 2026.',
    pros: [
      'Working, accessible components on day one with almost no design effort.',
      'Very well known; easy to hire for and to hand off.',
      'Works without a JavaScript framework or build step (CDN link is enough).',
      'Stable and thoroughly documented; huge theme and template market.',
    ],
    cons: [
      'Sites tend to look like Bootstrap unless you invest in theming.',
      'Ships CSS for every component unless you trim the Sass build.',
      'Overriding component styles often means fighting specificity.',
      'Its JavaScript plugins duplicate what React or Vue components already do.',
    ],
    chooseWhen:
      'Admin tools, internal apps, prototypes and server-rendered sites where speed to a usable UI matters more than a distinctive design, or where the team is not front-end specialist.',
  },
  {
    id: 'css-modules',
    name: 'Modern CSS and CSS Modules',
    examples: 'plain CSS, CSS Modules, Sass, Open Props',
    category: 'Write your own CSS',
    summary:
      'Hand-written stylesheets, scoped per component by CSS Modules or kept global with a naming convention. Native CSS now has nesting, cascade layers, container queries, :has() and custom properties, which removes much of the original case for a framework.',
    pros: [
      'No framework to learn or upgrade; skills transfer anywhere.',
      'Clean, semantic markup that reads well and suits content-heavy pages.',
      'Full control, including the newest CSS features the day browsers ship them.',
      'Zero runtime and supported by every bundler out of the box.',
    ],
    cons: [
      'Consistency depends entirely on team discipline and a good token system.',
      'Naming things, dead-CSS cleanup and file-hopping become ongoing costs.',
      'Stylesheets tend to grow with every feature.',
      'More design decisions up front before the first screen looks right.',
    ],
    chooseWhen:
      'Content sites, small projects, teams with strong CSS skills, long-lived codebases that want no framework dependency, and libraries that must not impose a styling tool on consumers.',
  },
  {
    id: 'runtime-css-in-js',
    name: 'Runtime CSS-in-JS',
    examples: 'styled-components, Emotion',
    category: 'Styles in JavaScript, injected at runtime',
    summary:
      'Styles are written in JavaScript next to components and injected when components render, with props driving dynamic styles. Still very widely installed (Emotion underpins MUI), but styled-components entered maintenance mode in March 2025 and its maintainer advised against it for new projects.',
    pros: [
      'Fully dynamic, prop-driven styles with real JavaScript logic.',
      'Scoped by default; styles are deleted with their component.',
      'Mature theming through React context.',
      'Huge existing install base (MUI and many design systems).',
    ],
    cons: [
      'Runtime cost: styles are serialised and injected while React renders.',
      'Relies on React context, which conflicts with React Server Components.',
      'styled-components is in maintenance mode; the ecosystem has been moving away.',
      'Harder to cache and larger client bundles than static CSS.',
    ],
    chooseWhen:
      'Existing apps already built on it, or on MUI, where a migration is not justified. Avoid it for new projects, especially with server components.',
  },
  {
    id: 'zero-runtime',
    name: 'Zero-runtime CSS-in-JS',
    examples: 'Panda CSS, vanilla-extract, StyleX',
    category: 'Typed styles compiled to static CSS',
    summary:
      'Styles are authored in TypeScript but extracted to static CSS at build time. Panda offers tokens, recipes and a Tailwind-like utility API; vanilla-extract gives type-safe .css.ts files; StyleX is Meta’s atomic system, also adopted by Linear.',
    pros: [
      'Type-checked tokens and variants: typos fail the build, not the UI.',
      'No runtime, so it is compatible with React Server Components.',
      'Strong fit for building a formal design system with variants and recipes.',
      'Atomic output (Panda, StyleX) keeps CSS size flat like Tailwind.',
    ],
    cons: [
      'Smaller communities and fewer ready-made component kits.',
      'More build configuration, and tied to supported bundlers.',
      'Styles in objects are more verbose than utility classes for quick work.',
      'Less familiar to most developers and to AI coding tools.',
    ],
    chooseWhen:
      'Large TypeScript codebases and design-system teams that want compile-time guarantees on tokens and variants, and are willing to own more tooling.',
  },
  {
    id: 'unocss',
    name: 'UnoCSS',
    examples: 'unocss with the Wind or Mini presets',
    category: 'Atomic CSS engine',
    summary:
      'An on-demand atomic CSS engine where every utility comes from presets you choose. The default presets are largely Tailwind-compatible, and you can define your own rules, shortcuts and attributify syntax.',
    pros: [
      'Very fast and highly configurable; you decide the utility vocabulary.',
      'Tailwind-compatible presets ease switching in either direction.',
      'Extras such as icon presets and attributify mode.',
      'Strong in the Vite and Vue ecosystems.',
    ],
    cons: [
      'Much smaller ecosystem and community than Tailwind.',
      'Flexibility means each project can end up with its own dialect.',
      'Fewer component kits, docs and learning resources.',
      'Tailwind v4’s speed has narrowed its original performance lead.',
    ],
    chooseWhen:
      'Vite or Vue projects whose teams want utility-first CSS but need custom rules or presets beyond what Tailwind’s configuration offers.',
  },
  {
    id: 'lightweight',
    name: 'Lightweight and classless frameworks',
    examples: 'Bulma, Pico CSS',
    category: 'Small opinionated stylesheets',
    summary:
      'Bulma offers readable component classes without JavaScript; Pico styles plain semantic HTML with almost no classes at all. Both trade flexibility for getting a decent-looking page with very little effort.',
    pros: [
      'Tiny learning curve; Pico needs almost no classes.',
      'No build step or JavaScript required.',
      'Readable markup and sensible defaults.',
      'Good for documentation, prototypes and small sites.',
    ],
    cons: [
      'Limited components and customisation compared with larger frameworks.',
      'Smaller communities and slower release cycles.',
      'Hard to stretch to complex app UIs.',
      'Distinctive designs still require writing your own CSS.',
    ],
    chooseWhen:
      'Small sites, docs, internal pages and prototypes, especially without a JavaScript framework, where good defaults beat flexibility.',
  },
];

const downloads: DownloadStat[] = [
  { pkg: 'tailwindcss', downloads: 192_508_043 },
  { pkg: 'sass', downloads: 46_147_252 },
  { pkg: '@emotion/react', downloads: 30_219_754 },
  { pkg: 'styled-components', downloads: 15_297_690 },
  { pkg: 'bootstrap', downloads: 8_582_953 },
  { pkg: '@vanilla-extract/css', downloads: 3_503_988 },
  { pkg: '@stylexjs/stylex', downloads: 2_946_918 },
  { pkg: 'daisyui', downloads: 1_493_739 },
  { pkg: '@pandacss/dev', downloads: 975_909 },
  { pkg: 'unocss', downloads: 860_117 },
  { pkg: 'bulma', downloads: 605_984 },
];

const scenarios: Scenario[] = [
  {
    id: 'saas',
    label: 'SaaS or product app',
    pick: 'Tailwind CSS',
    tailwindFits: true,
    why: 'Many screens, a custom brand and constant iteration: utilities keep the UI consistent without building a design system first.',
  },
  {
    id: 'marketing',
    label: 'Marketing or landing site',
    pick: 'Tailwind CSS',
    tailwindFits: true,
    why: 'Bespoke layouts and fast changes suit utilities, and static CSS output keeps pages light.',
  },
  {
    id: 'rsc',
    label: 'Next.js with server components',
    pick: 'Tailwind CSS (or CSS Modules)',
    tailwindFits: true,
    why: 'Both emit static CSS with no React context, so they work in server components where runtime CSS-in-JS does not.',
  },
  {
    id: 'prototype',
    label: 'AI-assisted prototype',
    pick: 'Tailwind CSS with shadcn/ui',
    tailwindFits: true,
    why: 'AI coding tools generate Tailwind most reliably, and shadcn/ui gives you accessible components you own.',
  },
  {
    id: 'admin',
    label: 'Internal admin tool',
    pick: 'Bootstrap',
    tailwindFits: false,
    why: 'Ready-made tables, forms and modals deliver a usable UI fastest when nobody needs a distinctive design.',
  },
  {
    id: 'content',
    label: 'Blog or documentation',
    pick: 'Modern CSS or Pico',
    tailwindFits: false,
    why: 'Mostly prose and semantic HTML: a small stylesheet is simpler than utilities on every element.',
  },
  {
    id: 'library',
    label: 'Published component library',
    pick: 'CSS Modules or vanilla-extract',
    tailwindFits: false,
    why: 'Consumers should not be forced to run Tailwind or match its version; ship self-contained CSS instead.',
  },
  {
    id: 'design-system',
    label: 'Enterprise design system',
    pick: 'Panda CSS or StyleX',
    tailwindFits: false,
    why: 'Type-checked tokens and variant recipes catch mistakes at build time across many teams.',
  },
  {
    id: 'legacy',
    label: 'Existing styled-components app',
    pick: 'Stay, migrate gradually',
    tailwindFits: false,
    why: 'Rewrites are costly. Migrate screen by screen (to Tailwind or a zero-runtime tool) only when you adopt server components or hit performance limits.',
  },
];

const tailwindFeatures: { name: string; where: string }[] = [
  { name: 'bg-linear-to-r + bg-clip-text', where: 'Gradient headline text' },
  {
    name: '@container and @lg: variants',
    where: 'Comparison cards reflow on their container width',
  },
  { name: 'aria-pressed:', where: 'Project-type chips restyle from their ARIA state' },
  { name: 'open: and group-open:', where: 'Competitor details expand and the chevron rotates' },
  { name: 'group-hover: and hover:-translate-y-1', where: 'Card lift and accent reveal' },
  { name: 'motion-safe:', where: 'Animations only for users who allow motion' },
  { name: 'snap-x + overflow-x-auto', where: 'Swipeable chip row on small screens' },
  { name: 'text-balance', where: 'Even line lengths in headings' },
  { name: 'Semantic theme tokens', where: 'Every colour follows the active theme and dark mode' },
];

const sources: { label: string; href: string }[] = [
  { label: 'Tailwind CSS documentation', href: 'https://tailwindcss.com/docs' },
  {
    label: 'styled-components: maintenance mode update (OpenCollective)',
    href: 'https://opencollective.com/styled-components/updates/thank-you',
  },
  {
    label: 'Sanity: cut styled-components into pieces',
    href: 'https://www.sanity.io/blog/cut-styled-components-into-pieces-this-is-our-last-resort',
  },
  {
    label: 'Bootstrap 6 alpha coverage (AlternativeTo)',
    href: 'https://alternativeto.net/news/2026/10/bootstrap-returns-with-version-6-alpha-bringing-ground-up-modernization-of-the-framework/',
  },
  {
    label: 'Linear: styling for the future with StyleX',
    href: 'https://linear.app/blog/styling-linear-for-the-future-stylex',
  },
  {
    label: 'OpenReplay: the state of CSS-in-JS in 2026',
    href: 'https://blog.openreplay.com/state-css-in-js-2026/',
  },
  { label: 'State of CSS 2026', href: 'https://2026.stateofcss.com/en-US/usage/' },
  {
    label: 'npm download counts API',
    href: 'https://github.com/npm/registry/blob/main/docs/download-counts.md',
  },
];

const formatDownloads = (value: number): string =>
  value >= 1_000_000 ? `${(value / 1_000_000).toFixed(1)}M` : `${Math.round(value / 1_000)}k`;

/**
 * Renders a pros-and-cons card for one styling approach.
 *
 * @param root0 - Component props
 * @param root0.approach - Approach to render
 * @param root0.highlight - Whether to give the card featured styling
 * @returns Approach card element
 */
const ApproachCard: FC<{ approach: Approach; highlight?: boolean }> = ({
  approach,
  highlight = false,
}) => (
  <details
    id={approach.id}
    className={`group @container rounded-2xl border bg-surface p-6 shadow-sm transition-all open:shadow-lg motion-safe:duration-300 ${
      highlight ? 'border-brand ring-2 ring-brand/20' : 'border-border hover:border-brand/50'
    }`}
    open={highlight}
  >
    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
      <div>
        <p className="text-xs font-semibold tracking-wider text-brand uppercase">
          {approach.category}
        </p>
        <h3 className="mt-1 text-xl font-bold text-text">{approach.name}</h3>
        <p className="mt-1 text-sm text-text-muted">{approach.examples}</p>
      </div>
      <span
        aria-hidden="true"
        className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-alt text-text-muted transition-transform group-open:rotate-180 group-hover:bg-brand/10 group-hover:text-brand"
      >
        ▾
      </span>
    </summary>

    <p className="mt-4 text-text-muted">{approach.summary}</p>

    <div className="mt-5 grid gap-4 @lg:grid-cols-2">
      <div className="rounded-xl bg-success-50 p-4 dark:bg-success-950/40">
        <h4 className="mb-2 font-semibold text-success-800 dark:text-success-300">Pros</h4>
        <ul className="space-y-2 text-sm text-text">
          {approach.pros.map(pro => (
            <li key={pro} className="flex gap-2">
              <span aria-hidden="true" className="text-success-600 dark:text-success-400">
                ✓
              </span>
              <span>{pro}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl bg-error-50 p-4 dark:bg-error-950/40">
        <h4 className="mb-2 font-semibold text-error-800 dark:text-error-300">Cons</h4>
        <ul className="space-y-2 text-sm text-text">
          {approach.cons.map(con => (
            <li key={con} className="flex gap-2">
              <span aria-hidden="true" className="text-error-600 dark:text-error-400">
                ✕
              </span>
              <span>{con}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <p className="mt-5 rounded-xl border-l-4 border-brand bg-brand/5 p-4 text-sm text-text">
      <span className="font-semibold">Choose it for: </span>
      {approach.chooseWhen}
    </p>
  </details>
);

/**
 * Renders the "Why Tailwind CSS" article: reasons, competitors, and when to pick each.
 *
 * @returns Why Tailwind CSS page element
 */
export const WhyTailwindPage: FC = (): React.JSX.Element => {
  const { setSEO } = useSEO();
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const scenario = scenarios.find(item => item.id === scenarioId) ?? scenarios[0];
  const maxDownloads = downloads[0].downloads;

  useEffect(() => {
    setSEO({
      title: 'Why Tailwind CSS - TailwindSpark',
      description:
        'Why teams choose Tailwind CSS, how it compares with Bootstrap, modern CSS, CSS-in-JS, Panda, StyleX and UnoCSS, and when to pick an alternative.',
    });
  }, [setSEO]);

  return (
    <div className="bg-surface">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-surface-alt">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl motion-safe:animate-pulse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent-400/20 blur-3xl"
        />
        <div className="relative container mx-auto max-w-5xl px-4 py-20">
          <p className="mb-3 text-sm font-semibold tracking-wider text-brand uppercase">
            Research · December 2026
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-balance text-text md:text-6xl">
            Why{' '}
            <span className="bg-linear-to-r from-brand to-accent-500 bg-clip-text text-transparent">
              Tailwind CSS
            </span>
            ?
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-text-muted md:text-xl">
            Tailwind is the most-installed way to style the web, but it is not the right tool for
            every project. This guide explains what it does well, how it compares with six
            alternatives, and how to choose.
          </p>
          <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-3 text-sm">
            {[
              ['#the-case', 'The case for Tailwind'],
              ['#adoption', 'Adoption'],
              ['#compare', 'Compare alternatives'],
              ['#decide', 'Which should you use?'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-full border border-border bg-surface px-4 py-2 font-medium text-text transition hover:border-brand hover:text-brand"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="container mx-auto max-w-5xl px-4 py-16">
        {/* The case */}
        <section id="the-case" aria-labelledby="case-heading" className="mb-20 scroll-mt-24">
          <h2 id="case-heading" className="mb-3 text-3xl font-bold text-balance text-text">
            The case for Tailwind in one picture
          </h2>
          <p className="mb-8 max-w-3xl text-text-muted">
            Traditional CSS asks you to name a thing, then describe it somewhere else. Tailwind
            describes it where it is. The same card, both ways:
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <figure className="rounded-2xl border border-border bg-surface-alt p-5">
              <figcaption className="mb-3 text-sm font-semibold text-text-muted">
                Separate stylesheet
              </figcaption>
              <pre className="overflow-x-auto rounded-lg bg-surface-inverse p-4 text-xs leading-relaxed text-text-inverse dark:bg-surface dark:text-text dark:ring-1 dark:ring-border">
                <code>{`<div class="card">…</div>

/* card.css */
.card {
  display: flex;
  gap: 1rem;
  padding: 1.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgb(0 0 0 / .1);
}
.card:hover { box-shadow: …; }
@media (min-width: 768px) {
  .card { padding: 2rem; }
}`}</code>
              </pre>
            </figure>
            <figure className="rounded-2xl border border-brand/40 bg-brand/5 p-5">
              <figcaption className="mb-3 text-sm font-semibold text-brand">Tailwind</figcaption>
              <pre className="overflow-x-auto rounded-lg bg-surface-inverse p-4 text-xs leading-relaxed text-text-inverse dark:bg-surface dark:text-text dark:ring-1 dark:ring-border">
                <code>{`<div class="flex gap-4 p-6 md:p-8
            rounded-xl shadow-sm
            hover:shadow-lg">
  …
</div>`}</code>
              </pre>
              <p className="mt-4 text-sm text-text-muted">
                No class name to invent, no file to open, and the responsive and hover rules sit
                beside the element they change. Delete the element and its styles go with it.
              </p>
            </figure>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Speed', 'Build and change UI without leaving the component.'],
              ['Consistency', 'One scale for spacing, colour and type across the team.'],
              ['Performance', 'A static stylesheet that stays small as the app grows.'],
              ['Ecosystem', 'Kits, tooling and AI assistants that all speak it.'],
            ].map(([title, body], index) => (
              <div
                key={title}
                className="group rounded-2xl border border-border bg-surface p-5 transition hover:-translate-y-1 hover:border-brand hover:shadow-lg motion-reduce:hover:translate-y-0"
              >
                <span className="text-3xl font-black text-brand/30 transition group-hover:text-brand">
                  0{index + 1}
                </span>
                <h3 className="mt-2 font-semibold text-text">{title}</h3>
                <p className="mt-1 text-sm text-text-muted">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Adoption */}
        <section id="adoption" aria-labelledby="adoption-heading" className="mb-20 scroll-mt-24">
          <h2 id="adoption-heading" className="mb-3 text-3xl font-bold text-text">
            Adoption at a glance
          </h2>
          <p className="mb-6 max-w-3xl text-text-muted">
            Weekly npm downloads, 28 November to 4 December 2026. Downloads count installs
            (including CI and transitive dependencies), not satisfaction, but the gap is hard to
            ignore.
          </p>
          <ol className="space-y-3">
            {downloads.map(stat => {
              const isTailwind = stat.pkg === 'tailwindcss';
              return (
                <li
                  key={stat.pkg}
                  className="grid grid-cols-[9rem_1fr_4rem] items-center gap-3 sm:grid-cols-[12rem_1fr_5rem]"
                >
                  <span
                    className={`truncate font-mono text-xs sm:text-sm ${isTailwind ? 'font-bold text-brand' : 'text-text-muted'}`}
                  >
                    {stat.pkg}
                  </span>
                  <span className="h-3 overflow-hidden rounded-full bg-surface-alt">
                    <span
                      className={`block h-full rounded-full ${isTailwind ? 'bg-linear-to-r from-brand to-accent-500' : 'bg-text-muted/40'}`}
                      style={{ width: `${Math.max((stat.downloads / maxDownloads) * 100, 0.8)}%` }}
                    />
                  </span>
                  <span
                    className={`text-right text-sm tabular-nums ${isTailwind ? 'font-bold text-text' : 'text-text-muted'}`}
                  >
                    {formatDownloads(stat.downloads)}
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="mt-4 text-xs text-text-muted">
            Emotion is pulled in by MUI and other libraries, and Sass is used alongside many of the
            other options, so their totals overstate direct choice.
          </p>
        </section>

        {/* Compare */}
        <section id="compare" aria-labelledby="compare-heading" className="mb-20 scroll-mt-24">
          <h2 id="compare-heading" className="mb-3 text-3xl font-bold text-text">
            Tailwind and its alternatives
          </h2>
          <p className="mb-8 max-w-3xl text-text-muted">
            Open any card for the full pros and cons. Tailwind is first, with its weaknesses listed
            as plainly as everyone else’s.
          </p>
          <div className="space-y-4">
            <ApproachCard approach={tailwind} highlight />
            {competitors.map(approach => (
              <ApproachCard key={approach.id} approach={approach} />
            ))}
          </div>
        </section>

        {/* Decide */}
        <section id="decide" aria-labelledby="decide-heading" className="mb-20 scroll-mt-24">
          <h2 id="decide-heading" className="mb-3 text-3xl font-bold text-text">
            Which should you use?
          </h2>
          <p className="mb-6 max-w-3xl text-text-muted">Pick what you are building.</p>

          <div
            role="group"
            aria-label="Project type"
            className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            {scenarios.map(item => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === scenarioId}
                onClick={() => setScenarioId(item.id)}
                className="shrink-0 snap-start rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-text transition hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-brand-fg"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div
            key={scenario.id}
            aria-live="polite"
            className={`mt-6 rounded-2xl border-2 p-6 motion-safe:animate-[fadeInUp_400ms_ease-out_both] ${
              scenario.tailwindFits
                ? 'border-success-500 bg-success-50 dark:bg-success-950/40'
                : 'border-warning-500 bg-warning-50 dark:bg-warning-950/40'
            }`}
          >
            <p className="text-sm font-semibold text-text-muted">
              {scenario.tailwindFits ? 'Tailwind is a strong fit' : 'Consider an alternative'}
            </p>
            <p className="mt-1 text-2xl font-bold text-text">{scenario.pick}</p>
            <p className="mt-2 text-text">{scenario.why}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface-alt p-6">
              <h3 className="mb-3 text-lg font-semibold text-text">Ideal Tailwind projects</h3>
              <ul className="list-disc space-y-2 pl-5 text-text-muted marker:text-success-600">
                <li>Component-based apps with a custom brand and frequent UI change.</li>
                <li>Teams that want consistency without building a design system first.</li>
                <li>React Server Components, static sites and edge-rendered pages.</li>
                <li>Products built with AI coding tools or on shadcn/ui-style kits.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-surface-alt p-6">
              <h3 className="mb-3 text-lg font-semibold text-text">When to avoid it</h3>
              <ul className="list-disc space-y-2 pl-5 text-text-muted marker:text-warning-600">
                <li>You need finished components today and design does not matter: Bootstrap.</li>
                <li>Mostly prose or semantic HTML: modern CSS or Pico.</li>
                <li>A library others will install: CSS Modules or vanilla-extract.</li>
                <li>Strict typed tokens across many teams: Panda CSS or StyleX.</li>
                <li>The team strongly prefers writing CSS: let them; modern CSS is excellent.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Features used */}
        <section
          aria-labelledby="features-heading"
          className="mb-16 rounded-3xl bg-linear-to-br from-brand/10 via-surface-alt to-accent-500/10 p-8"
        >
          <h2 id="features-heading" className="mb-2 text-2xl font-bold text-text">
            Tailwind features used on this page
          </h2>
          <p className="mb-6 text-text-muted">
            Everything above is styled with utilities from this project’s theme. A few worth
            noticing:
          </p>
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tailwindFeatures.map(feature => (
              <div
                key={feature.name}
                className="rounded-xl bg-surface/80 p-4 ring-1 ring-border backdrop-blur-sm"
              >
                <dt className="font-mono text-sm font-semibold text-brand">{feature.name}</dt>
                <dd className="mt-1 text-sm text-text-muted">{feature.where}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-text-muted">
            Want the backstory? Read{' '}
            <Link to="/tailwind-history" className="font-medium text-brand hover:text-brand-hover">
              the history of Tailwind CSS
            </Link>{' '}
            or browse the{' '}
            <Link to="/design-system" className="font-medium text-brand hover:text-brand-hover">
              component showcase
            </Link>
            .
          </p>
        </section>

        {/* Sources */}
        <section aria-labelledby="why-sources-heading">
          <h2 id="why-sources-heading" className="mb-4 text-xl font-semibold text-text">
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
          <p className="mt-4 text-xs text-text-muted">
            Download figures were read directly from the npm API. Project status notes reflect
            official announcements as of December 2026; pros and cons are this project’s assessment.
          </p>
        </section>
      </div>
    </div>
  );
};
