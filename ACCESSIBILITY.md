# Accessibility

Darkade is a resource **for blind and low-vision users**. Accessibility is not a
feature here — it is the product. This document is the shared standard so the
whole team builds the same way.

## The target

**WCAG 2.2 level AA**, plus extra care on the criteria that matter most to
screen-reader users (names/labels, focus order, announcements, keyboard
operability).

We do **not** target AAA as a blanket goal. AAA requires things like 7:1 contrast
everywhere and sign-language for all video; chasing it wastes effort on criteria
that don't help our users. We exceed AA deliberately where it helps blind users,
not as a checkbox.

## The golden rule

> A linter and axe catch maybe a third of accessibility issues — the mechanical
> ones. The rest is judgment and runtime behaviour that **only a real screen
> reader reveals.** Tooling is the floor, not the goal.

So we test with screen readers, and with real blind testers, on every feature.

## Prefer native HTML — don't overuse ARIA

> "Overuse of ARIA" is the #1 website mistake our blind testers report.

The first rule of ARIA is **don't use ARIA**: a native `<button>`, `<a>`,
`<label>`, `<nav>`, `<main>`, `<dialog>`, `<ul>`, heading, etc. already carries
the right role, state and keyboard behaviour for free. Reach for an ARIA
attribute only when there is genuinely no native element that does the job
(e.g. `role="alert"` to announce a form error). Redundant ARIA (`role="status"`
_and_ `aria-live`, `role="button"` on a `<button>`, labelling things that are
already labelled) actively makes the screen-reader experience worse.

Also: **SvelteKit already announces route changes** to screen readers via a
built-in live region — don't add your own announcer.

## Tooling we have

| Tool                              | What it catches                                                        | When it runs                                                                   |
| --------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| **Svelte compiler a11y warnings** | Missing labels/alt, bad ARIA, etc. (static)                            | `npm run check`, dev server, build                                             |
| **axe-core dev overlay**          | Contrast, broken ARIA relationships, duplicate ids, runtime DOM issues | Automatically in `npm run dev` — open the browser console after each page load |
| **Manual screen-reader testing**  | Everything that actually matters                                       | Every PR (see checklist)                                                       |

Run the static checks before pushing:

```bash
npm run check   # surfaces Svelte's a11y warnings
npm run lint
```

The axe overlay logs to the **browser console** as you navigate in dev — green
means no violations, red is an expandable group with a link to the fix for each
issue.

## Building blocks (already in the codebase)

- `src/app.css` — `.visually-hidden`, `.skip-link`, a global focus indicator,
  and reduced-motion support. **Never remove a focus outline** without an
  equally visible replacement.
- `src/lib/components/FormError.svelte` — form errors that are _announced_ the
  moment they appear (`role="alert"`). Use this for every form, don't hand-roll
  an error `<p>`.
- `src/routes/+layout.svelte` — provides the skip link and the `<main id="main">`
  landmark for every page. (Route-change announcements are handled by SvelteKit
  itself — we don't add our own.)

## Checklist for every PR

- [ ] **Keyboard only:** can you reach and operate everything with Tab / Shift+Tab
      / Enter / Space / arrows? Is the focus order logical? Is focus always
      visible?
- [ ] **Screen reader:** test with VoiceOver (Mac: Cmd+F5) or NVDA (Windows, free).
      Does every control announce a clear name and role? Are errors and status
      changes announced?
- [ ] **Labels:** every input has an associated `<label>` (matching `for`/`id`),
      every button/link has meaningful text, every meaningful image has `alt`.
- [ ] **Landmarks & headings:** content sits in `<main>`/`<nav>` etc., and the
      heading order is sensible (no skipped levels, one `<h1>`).
- [ ] **Not colour alone:** state/meaning is never conveyed by colour only.
- [ ] **axe is clean** in the dev console for the pages you touched.

## Screen readers to test with

- **VoiceOver** — built into macOS (Cmd+F5) and iOS.
- **NVDA** — free on Windows: <https://www.nvaccess.org/>.
- **TalkBack** — built into Android.

## Appearance options

Users can pick a theme and text size from the **Appearance** menu in the header.
Choices persist (localStorage) and are applied before first paint via a small
inline script in `app.html`, so there's no flash on reload.

- **Themes** (`data-theme` on `<html>`): Dark (default), High contrast, Light,
  Colour-blind friendly (orange/blue). Each is just a re-map of the design
  tokens in `app.css` — components never hard-code colours, so adding a theme is
  ~12 custom properties. All pairs meet WCAG AA contrast.
- **Text size** (`data-text`): Normal / Large. Large bumps the root font size;
  everything is in `rem`, so the whole UI scales.

The model lives in `src/lib/theme.ts`; the control is
`src/lib/components/ThemeControls.svelte`.

## Tester feedback widget

Every page has a **"Report an accessibility problem"** button. Testers can
describe a problem without leaving the keyboard or the page; the report is sent
to the team's Discord channel with the page address attached.

Configure the destination with `FEEDBACK_DISCORD_WEBHOOK_URL` (see `.env.example`).
If it's unset, reports are logged to the server console — fine for local dev.
