# TailwindSpark ✨

[![Deploy](https://github.com/MakeBoldSolutions/TailwindSpark/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/MakeBoldSolutions/TailwindSpark/actions/workflows/deploy.yml)
[![Security Scan](https://github.com/MakeBoldSolutions/TailwindSpark/actions/workflows/security.yml/badge.svg?branch=main)](https://github.com/MakeBoldSolutions/TailwindSpark/actions/workflows/security.yml)
[![Version](https://img.shields.io/github/package-json/v/MakeBoldSolutions/TailwindSpark)](https://github.com/MakeBoldSolutions/TailwindSpark)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![React](https://img.shields.io/github/package-json/dependency-version/MakeBoldSolutions/TailwindSpark/react?filename=apps%2Fdemo-app%2Fpackage.json)](https://react.dev/)
[![TypeScript](https://img.shields.io/github/package-json/dependency-version/MakeBoldSolutions/TailwindSpark/dev/typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/github/package-json/dependency-version/MakeBoldSolutions/TailwindSpark/dev/tailwindcss)](https://tailwindcss.com/)

A comprehensive Tailwind CSS showcase and learning resource built as a production-ready React TypeScript monorepo. Demonstrates modern web development patterns, design systems, and component architecture.

**Live Site**: [Tailwind.makeboldspark.com](https://Tailwind.makeboldspark.com) • **[Full Documentation](./.knowledge/guides/)**

![TailwindSpark Demo](https://raw.githubusercontent.com/MakeBoldSolutions/TailwindSpark/main/apps/demo-app/public/TailwindSpark.png)

## About

TailwindSpark demonstrates modern React patterns with Tailwind CSS 4's `@theme` directive, semantic design tokens, and comprehensive component examples in a production-ready TypeScript monorepo.

**Live Site**: [Tailwind.makeboldspark.com](https://Tailwind.makeboldspark.com)

> Built by [Mark Hazleton](https://markhazleton.com) — Technical Solutions Architect
> Part of the [MakeBoldSpark](https://makeboldspark.com) portfolio of technical demonstrations.

## Why TailwindSpark?

**Learn by Example**: Explore cutting-edge React patterns with Tailwind CSS 4's @theme directive, semantic design tokens, and comprehensive component examples.

**Production Quality**: Built with strict TypeScript, 40% test coverage minimum, WCAG AA accessibility, automated CI/CD, and formal code governance via a [project constitution](./.knowledge/governance/constitution.md).

**Modern Architecture**: Turborepo monorepo with shared design tokens, reusable UI components, and optimized build pipeline demonstrating scalable patterns.

**Active Maintenance**: Automated dependency updates via Dependabot, security scanning, performance monitoring, and regular constitutional compliance audits.

## 🚀 Quick Start

Requires Node.js 26 or later and npm 12 (see `engines` and `packageManager` in `package.json`).

```bash
git clone https://github.com/MakeBoldSolutions/TailwindSpark.git
cd TailwindSpark
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to explore interactive components, design system examples, and production patterns.

## 📁 Project Structure

```text
TailwindSpark/
├── apps/demo-app/              # Main React application
├── packages/
│   ├── design-tokens/          # Shared design system
│   └── ui-components/          # Reusable UI components
└── .knowledge/                 # Guides, governance, and decisions (DevSpark)
```

## 📚 Documentation

**Getting Started**

- [Setup & Development Guide](./.knowledge/guides/GETTING_STARTED.md)
- [Architecture Overview](./.knowledge/guides/ARCHITECTURE.md)
- [Testing Standards](./.knowledge/guides/TESTING.md)

**Project Governance**

- [Constitution](./.knowledge/governance/constitution.md) - Formal coding standards and principles

**Resources**

- [Deployment Guide](./.knowledge/guides/DEPLOYMENT.md)
- [Branding Guidelines](./.knowledge/guides/BRANDING.md)
- [Changelog](./.knowledge/guides/CHANGELOG.md)

## 🛠️ Key Scripts

```bash
npm run dev          # Development server with HMR
npm run build        # Production build (all packages)
npm run sync:data    # Explicitly refresh tracked content snapshots
npm run version:bump # Explicit release version update
npm run test         # Vitest unit and component tests
npm run test:coverage # Tests with coverage thresholds
npm run e2e          # Playwright smoke tests
npm run lint         # Oxlint + custom rules
npm run format:check # Prettier check (CI gate)
npm run type-check   # TypeScript across all packages
```

CI (`.github/workflows/deploy.yml`) runs lint, format check, type check, `npm audit`, unit tests with coverage, the production build and the Playwright smoke tests on every push and pull request to `main`, and deploys `main` to GitHub Pages.

For detailed technical specifications, architecture decisions, and development quality metrics, see the [architecture decisions](./.knowledge/governance/decisions/) and [coding standards](./.knowledge/governance/coding-standards.md).

## 👨‍💻 Author

Mark Hazleton

- Website: [markhazleton.com](https://markhazleton.com)
- GitHub: [@markhazleton](https://github.com/markhazleton)
- LinkedIn: [Mark Hazleton](https://linkedin.com/in/markhazleton)

---

**[View Live Site](https://Tailwind.makeboldspark.com)** • **[Documentation](./.knowledge/guides/)** • **[Report Bug](https://github.com/MakeBoldSolutions/TailwindSpark/issues)**

Built with ❤️ using React, TypeScript, and Tailwind CSS
Contributions welcome! Review the [Constitution](./.knowledge/governance/constitution.md) for coding standards.

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

---

**Part of the [MakeBoldSpark](https://makeboldspark.com) Portfolio** • Created by [Mark Hazleton](https://markhazleton.com) • Built with React 19, TypeScript 7, and Tailwind CSS 4
