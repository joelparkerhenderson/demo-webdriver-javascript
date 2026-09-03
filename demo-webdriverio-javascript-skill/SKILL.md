---
name: demo-webdriverio-javascript
description: Explains and adapts the demo-webdriverio-javascript Mocha/WebdriverIO test suite (real assertions for locating elements by id/name/class/link-text/xpath and interacting with a text input, checkbox, radio, and select) against https://testingexamples.github.io; invoke when asked to run, explain, extend, or port this suite, or to adapt it to a different site or WebdriverIO version.
---

This skill covers the `demo-webdriverio-javascript` repo: a real Mocha test
suite (`test/specs/demo.js`, run via WebdriverIO's test runner and
configured in `wdio.conf.js`) that demonstrates and asserts the core
WebdriverIO selector strategies (`$('#id')`, `$('[name="..."]')`,
`$('.class')`, `$('=link text')`, XPath) and basic form interactions
(typing, checking a checkbox and radio, selecting a dropdown option)
against the public demo site https://testingexamples.github.io. Unlike its
sibling repos, this one is a real assertion-based test suite, not a
console.log walkthrough.

To run it: `npm install`, then `npm test` (or `npm run demo`, or `npx wdio
run wdio.conf.js` directly) — see README.md's Install and Run sections. It
launches a visible local Chrome window and reports Mocha pass/fail results
via the spec reporter.

To adapt this suite to a different site: change `baseUrl` in
`wdio.conf.js`, update every selector in `test/specs/demo.js` to match the
new site's markup, and update every assertion to match its expected
values, then update `spec/index.md` to match — the spec and the code must
always agree. To adapt to a newer WebdriverIO version: update the
`@wdio/*` and `chromedriver` dependencies and re-check `wdio.conf.js` for
config-shape changes; the selector/assertion API used here (`$`,
`isExisting`, `isSelected`, `getValue`, `setValue`, `selectByIndex`) is
part of WebdriverIO's stable core and is unlikely to change.

This skill summarizes the repo. `AGENTS.md` and `spec/index.md` are the
source of truth — if this skill's summary ever disagrees with those, they
win.
