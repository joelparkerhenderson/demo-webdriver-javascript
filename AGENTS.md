# Agent instructions: demo-webdriverio-javascript

Demo WebdriverIO JavaScript is a small Mocha-based WebdriverIO test suite
(`test/specs/demo.js`) that demonstrates locating elements on
https://testingexamples.github.io by id, attribute (name), class, link
text, and XPath, then filling a text input, checking a checkbox, checking a
radio button, and selecting a dropdown option — each `it` block backed by a
real assertion.

`spec/index.md` is the single source of truth for the exact scenario this
demo walks through: the target URL, every selector used, and the expected
values. If the code in `test/specs/demo.js` and `spec/index.md` ever
disagree, that is a defect in one of them — fix it before doing anything
else.

For how to install dependencies and run the suite, see the Install and Run
sections in `README.md` rather than duplicating those steps here.

Non-negotiable: the assertions in `test/specs/demo.js` are real
test-framework assertions (`assert(...)`, `assert.strictEqual(...)`,
`isExisting()`, `isSelected()`, `getValue()`), not `console.log` statements
— keep them that way. Don't downgrade this repo to a walkthrough-only
script; that's what the sibling repos demo-selenium-javascript and
demo-playwright-typescript are for.

CLAUDE.md is a pointer to this file — it is the single source of truth for
agent instructions.
