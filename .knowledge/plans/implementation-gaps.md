# Implementation Gaps

> **TL;DR for the Product Owner**
> _What_: Open gaps between the codebase and the constitution's standards.
> _Why_: These are tracked technical debt; each item is removed once the code satisfies it.
> _Status_: Verified 2026-12-05 by `/devspark-site-audit`.
> _Decision needed_: none.

## Open gaps

1. **Coverage threshold maturity** (constitution §II Testing Standards): the 40% minimum is enforced. Current coverage is about 66% of lines in the demo app and 98% in ui-components, so raising the floor in a future amendment is feasible.

## Recommended improvements

1. **Structured logging**: the code uses plain `console.warn`/`console.error`. Consider structured logging for production.
2. **API mocking for integration tests**: there is no MSW or equivalent. Consider Mock Service Worker.
3. **Import order enforcement**: no import-sorting standard is enforced. Consider an Oxlint import-ordering rule or a Prettier import-sorting plugin.
