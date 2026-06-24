// Dev-only accessibility auditing with axe-core.
//
// This runs the same engine browser a11y extensions use, directly against the
// live DOM, and logs any violations to the browser console as you navigate.
// It catches things a static linter cannot: insufficient colour contrast,
// broken ARIA relationships, missing form labels at runtime, duplicate ids, etc.
//
// It is tree-shaken out of production builds (guarded by `dev`) and only ever
// imported dynamically, so axe-core never ships to real users.

let scheduled: ReturnType<typeof setTimeout> | undefined;

export async function runAxe() {
  const axe = (await import('axe-core')).default;

  // Audit against WCAG 2.1/2.2 A + AA. AAA rules are noisy and rarely the right
  // target (see ACCESSIBILITY.md); add 'wcag2aaa' here if you want to see them.
  const results = await axe.run(document, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }
  });

  if (results.violations.length === 0) {
    console.info('%ca11y ✓ no axe violations on this page', 'color: green');
    return;
  }

  console.groupCollapsed(
    `%ca11y ✗ ${results.violations.length} axe violation(s) — click to expand`,
    'color: #b00020; font-weight: bold'
  );
  for (const v of results.violations) {
    console.groupCollapsed(`[${v.impact}] ${v.help}`);
    console.log('Why:', v.description);
    console.log('Docs:', v.helpUrl);
    console.log('Affected elements:', v.nodes.map((n) => n.target).flat());
    console.groupEnd();
  }
  console.groupEnd();
}

// Debounced so a burst of DOM updates triggers a single audit.
export function scheduleAxe() {
  clearTimeout(scheduled);
  scheduled = setTimeout(runAxe, 800);
}
