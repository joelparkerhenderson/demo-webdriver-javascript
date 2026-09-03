# Spec: demo-webdriverio-javascript

## Summary

This spec describes the exact Mocha/WebdriverIO test suite that
`test/specs/demo.js` runs against https://testingexamples.github.io.

## Scope

This spec covers the suite's target site, every selector it uses, and every
assertion it makes, so that the code and this document can be checked
against each other.

This spec does not cover installing Node, WebdriverIO, or ChromeDriver, or
troubleshooting driver/browser version mismatches — see `README.md` for
that.

## Principles and rules

* This is a real Mocha test suite with real assertions — every `it` block
  must have a genuine pass/fail assertion, not just `console.log`.
* The base URL is configured once, in `wdio.conf.js`
  (`baseUrl: 'https://testingexamples.github.io'`), and the spec navigates
  with `browser.url('/')` in a `before` hook.

## Detail

Target URL: `https://testingexamples.github.io` (configured as `baseUrl` in
`wdio.conf.js`; the suite navigates with `browser.url('/')`).

Top-level suite: `describe('Demo WebdriverIO', ...)`.

### `describe('Find elements in various ways', ...)`

1. `it('should find an element by id')` — `$('#id-example-1')` finds
   `<p id="id-example-1">Lorem Ipsum</p>`; asserts `isExisting()`.
2. `it('should find an element by name')` —
   `$('[name="name-example-1"]')` finds
   `<p name="name-example-1">Lorem Ipsum</p>`; asserts `isExisting()`.
3. `it('should find an element by class name')` —
   `$('.class-example-1')` finds
   `<p class="class-example-1">Lorem Ipsum</p>`; asserts `isExisting()`.
4. `it('should find an element that is a link by its text')` —
   `$('=Link Example 1')` finds
   `<a href="https://example.com">Link Example 1</a>`; asserts
   `isExisting()`.
5. `it('should find an element by XPath query')` —
   `$("//input[@type='submit']")` finds `<input type=submit>`; asserts
   `isExisting()`.

### `describe('Interact with form inputs in various ways', ...)`

* `it('should type in a text input')` — `$('#text-example-1-id')`,
  `setValue('hello')`, asserts `getValue()` strictly equals `'hello'`.
* `it('should click a checkbox input')` —
  `$('#checkbox-example-1-id')`, `click()`, asserts `isSelected()` is
  true.
* `it('should click a radio input')` —
  `$('#radio-example-1-option-1-id')`, `click()`, asserts `isSelected()`
  is true.
* `it('should choose a select input option')` —
  `$('#select-example-1-id')`, `selectByIndex(0)`, asserts `getValue()`
  strictly equals `'a'` (index 0 is
  `<option id="select-example-1-option-1-id" value="a">alfa</option>`).

## Acceptance criteria

This demo still works when: all Mocha `it` blocks pass (`npm test`, `npm
run demo`, or `npx wdio run wdio.conf.js` exits with status zero).

## Related topics

* [../README.md](../README.md)
* [../AGENTS.md](../AGENTS.md)

## Sources

* <https://testingexamples.github.io>
