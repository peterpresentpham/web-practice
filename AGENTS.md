# Project

A personal archive of frontend practice: small, independent demos (animation, charts, CSS layout, React core, state management, UI) collected since 2021. The goal is to be easy to look back on, so each demo should be findable, self-contained and say what it taught. Stack: Vite, React 19, TypeScript (strict), React Router 7, Tailwind CSS v4, shadcn/ui. Package manager: **npm** (never bun or yarn).

The code is being moved to the structure below in steps. Until a folder has moved, its old location (`src/pages/`, `src/components/`, `src/configs/`, `src/services/`) stays valid, but put nothing new there. The code from before the refactor is at the tag `archive/2026`.

# Where code goes

| Folder                      | Contents                                                                                                   |
| --------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `src/app/`                  | Entry, router, providers, layout and the demo registry. No demo code.                                      |
| `src/demos/[group]/[demo]/` | Everything one demo needs: page, components, hooks, store, data, assets, styles, and its `meta.ts`.        |
| `src/shared/`               | Only what two or more demos, or the app shell, use: `ui/`, `hooks/`, `lib/`, `i18n/`, `styles/`, `types/`. |
| `src/shared/ui/shadcn/`     | The shadcn primitives.                                                                                     |
| `playground/`               | Standalone scripts and HTML files that are not part of the app.                                            |
| `documents/`                | Longer notes, such as the list of archived demos.                                                          |
| `tests/smoke/`              | Playwright test that opens every route.                                                                    |

Groups: `animation`, `charts`, `css-layout`, `react-core`, `state`, `ui`.

# Demos

- Adding a demo means adding one folder. Its `meta.ts` holds the title, group, tags, the date it was learned and a note on what it teaches. Routes, menu and home page are generated from it: never register a demo by hand anywhere else.
- Demo pages are lazy loaded. Never import a demo, or a library only demos use, from `src/app/` or `src/shared/`.
- A demo never imports from another demo. Code needed by a second demo moves to `src/shared/`.
- Different libraries for the same job (Highcharts, ECharts, D3, amCharts; MobX, Zustand, Redux) are kept on purpose, for comparison. Do not merge them.
- Before deleting a demo, ask the user. Record it in `documents/archive.md` with the last commit that had it.

# Code rules

- **Components:** each `.tsx` file exports exactly one default component. The shadcn primitives are the exception. Props are typed as `TProps`. Never write a wrapper that only forwards props.
- **File length:** at most 200 lines. Above that, move parts into sub-components, hooks or utils. Only these may be longer, as long as they keep one responsibility: a canvas, D3 or chart renderer that cannot reasonably be split, and files of closely related constants, types or sample data.
- **Types:** every `type` and `interface` name starts with `T`. Types used by one demo stay in that demo; types used more widely go in `src/shared/types/`.
- **Constants:** tuning numbers and thresholds go in a `config.ts` in the demo, with a short comment on what they mean.
- **Styling:** Tailwind utility classes, on the standard scale (`p-4`, `gap-2`). Use arbitrary values (`p-[17px]`) only when nothing standard fits. Keyframes and CSS that Tailwind cannot express go in a CSS file next to the demo. Write no new MUI code: it is being removed.
- **Effects:** every timer, listener, animation loop and canvas is cleaned up when the demo unmounts.

# Texts and docs

- App shell texts and demo titles come from the translation hook. Add each key to both `en.json` and `vi.json`, with the same keys. Sample content inside a demo may be hard-coded.
- `README.md` only introduces the project and how to run it for development. Update it when the stack or commands change. Anything longer goes in `documents/`.

# Dependencies and security

- Before adding a package, check that the platform, React or an installed package cannot do it already. Remove a package together with its last import.
- `package-lock.json` is the only lockfile. Commit it with every dependency change, and never add a `bun.lock` or `yarn.lock`.
- Fix alerts by upgrading the package that pulls in the vulnerable version. Use `overrides` in `package.json` only when that package has no fixed release, and drop the override once it does.
- Upgrade major versions one package at a time.

# Checks and tests

- Before reporting work as done, it must pass `npm run typecheck`, `npm run eslint` and `npx prettier --check .`, and `npm run build` after larger changes. After dependency changes, also `npm audit`. These may run without asking.
- **Never run tests on your own** (`npm run test:smoke`, `playwright test`), including a single file or case. Ask the user every time; one approval does not cover the next run.
- Writing and updating tests is fine.

# Commits

- **Never commit or push on your own.** Leave the changes in the working tree; the user commits. Commit only when the user asks for it in that message.
- **Never create or switch branches on your own.** Ask the user first.

When the user asks for a commit and says nothing else about it:

- Stage **all** changes and put them in **one single commit** on the current branch, even when that is `main`.
- Use a conventional commit subject (`feat:`, `fix:`, `refactor:`...) and lines of at most 100 characters, as commitlint requires. Keep the message short: **at most 2 short sentences in total**, counting the subject line.
