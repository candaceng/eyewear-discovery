# Clearview eyewear education

Live site: [eyewear-discovery.netlify.app](https://eyewear-discovery.netlify.app)

A tablet-first, client-only demonstration for independent optometry clinics. The goal is to help patients understand options and start informed conversations, with future evaluation of patient experience and optical capture rates.

## Local setup

Use Node 22+ and npm. Run `npm install`, `npm run dev`. Run `npm test` for ranking tests, `npm run build` for TypeScript and production output. For browser tests: `npx playwright install chromium`, then `npm run test:e2e`.

## Architecture

React/TypeScript and Vite with Tailwind and responsive CSS. Responsibilities are separated as follows:

- `src/main.tsx`: browser entry point.
- `src/App.tsx`: session state and workflow coordination.
- `src/components/`: shared interface components.
- `src/screens/`: welcome, questionnaire, exploration and summary screens.
- `src/modules/`: independent interactive educational modules and their dispatcher.
- `src/recommendations/`: deterministic ranking engine, its interfaces and unit tests.
- `src/config/`: clinic JSON and explicit TypeScript configuration interface.
- `src/content/education.json`: editable questionnaire and lens explanations. Additional conversation copy lives in the educational modules and summary screen.
- `src/hooks/useSessionReset.ts`: inactivity cleanup.
- `src/styles/index.css`: global responsive styles.

The ranking engine owns topic metadata, scoring, stable tie-breaking, explanations and diversity-aware selection within a time budget. Its Ranker interface supports a future learned implementation. It selects education, never treatment.

## Formatting and linting

Install the recommended **Prettier - Code formatter** and **ESLint** extensions when VS Code prompts (or search Extensions). Workspace settings enable Prettier formatting on save and ESLint fixes on explicit save. The CLI uses the same project configuration:

```sh
npm run format
npm run format:check
npm run lint
npm test
npm run build
npm run test:e2e
```

In Windows PowerShell, use `npm.cmd` instead of `npm` if script policy blocks npm.ps1. Prettier handles layout; ESLint checks TypeScript conventions, React Hooks and refresh-compatible exports. Build also checks TypeScript types. Generated files and dependency directories are ignored. These checks are available locally; CI automation has not yet been configured.

## Current limitations and roadmap

The geometric lens diagrams are conceptual. There are no clinical eligibility rules or validated patient outcomes. Ranking weights are a transparent baseline requiring pilot review; selection is greedy rather than an optimal knapsack solution. Accessibility uses semantic controls, keyboard focus, contrast and large touch areas but still needs older-adult usability testing and assistive-technology review. A low time budget can yield fewer than two guides. Session reset has no countdown warning. Only English is available. The complete experience duration depends on reading and interaction speed.

Next: clinician content review, clinic usability pilot, accessible reset warning, localization and configurable content schema validation. Later, only with separate privacy and evaluation plans: anonymous analytics/A-B testing, pretrained depth-aware visualizations, authorized catalogue CLIP search, approved retrieval-based education and multi-clinic administration. None is implemented in this MVP.

Educational review references: [AAO lens design overview](https://www.aao.org/eye-health/treatments/pros-cons-progressive-lenses-computer-glasses) and [CCOHS computer-specific glasses](https://www.ccohs.ca/oshanswers/ergonomics/office/computer_glasses.html). These support general terminology; they do not validate this app or replace clinician review.
