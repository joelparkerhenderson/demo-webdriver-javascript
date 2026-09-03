///
// Demo of WebdriverIO browser automation with JavaScript
// Please see the file README.md for more information.
//
// ## Tracking
//
//   * Package: demo-webdriverio-javascript
//   * Version: 1.0.0
//   * Created: 2025-01-22T00:00:00Z
//   * Updated: 2025-01-22T00:00:00Z
//   * License: GPL-2.0-or-greater or for custom license contact us
//   * Contact: Joel Parker Henderson (joel@joelparkerhenderson.com)
///

import { strict as assert } from 'assert';

describe('Demo WebdriverIO', () => {

    before(async () => {
        // Navigate to the test website
        await browser.url('/');
    });

    describe('Find elements in various ways', () => {

        it('should find an element by id', async () => {
            // Find an element by id.
            //
            // This demonstrates `$('#id')` selector.
            //
            // Example HTML:
            //
            //      <p id="id-example-1">Lorem Ipsum</p>
            //
            const elementById = await $('#id-example-1');
            const outerHTML = await elementById.getHTML();
            console.log(outerHTML);
            assert(await elementById.isExisting());
        });

        it('should find an element by name', async () => {
            // Find an element by name.
            //
            // This demonstrates `$('[name="..."]')` selector.
            //
            // Example HTML:
            //
            //     <p name="name-example-1">Lorem Ipsum</p>
            //
            const elementByName = await $('[name="name-example-1"]');
            const outerHTML = await elementByName.getHTML();
            console.log(outerHTML);
            assert(await elementByName.isExisting());
        });

        it('should find an element by class name', async () => {
            // Find an element by class name.
            //
            // This demonstrates `$('.classname')` selector.
            //
            // Example HTML:
            //
            //     <p class="class-example-1">Lorem Ipsum</p>
            //
            const elementByClassName = await $('.class-example-1');
            const outerHTML = await elementByClassName.getHTML();
            console.log(outerHTML);
            assert(await elementByClassName.isExisting());
        });

        it('should find an element that is a link by its text', async () => {
            // Find an element that is a link by its text.
            //
            // This demonstrates `$('=linktext')` selector.
            //
            // Example HTML:
            //
            //     <a href="https://example.com">Link Example 1</a>
            //
            const elementByLinkText = await $('=Link Example 1');
            const outerHTML = await elementByLinkText.getHTML();
            console.log(outerHTML);
            assert(await elementByLinkText.isExisting());
        });

        it('should find an element by XPath query', async () => {
            // Find an element by XPath query.
            //
            // This demonstrates XPath selector.
            //
            // Example HTML:
            //
            //     <input type=submit>
            //
            const elementByXPath = await $("//input[@type='submit']");
            const outerHTML = await elementByXPath.getHTML();
            console.log(outerHTML);
            assert(await elementByXPath.isExisting());
        });

    });

    describe('Interact with form inputs in various ways', () => {

        it('should type in a text input', async () => {
            // Type in a text input.
            //
            // Example HTML:
            //
            //     <input type="text" id="text-example-1-id">
            //
            const text = await $('#text-example-1-id');
            const outerHTML = await text.getHTML();
            console.log(outerHTML);
            await text.setValue('hello');
            const value = await text.getValue();
            assert.strictEqual(value, 'hello');
        });

        it('should click a checkbox input', async () => {
            // Click a checkbox input.
            //
            // Example HTML:
            //
            //     <input type="checkbox" id="checkbox-example-1-id">
            //
            const checkbox = await $('#checkbox-example-1-id');
            const outerHTML = await checkbox.getHTML();
            console.log(outerHTML);
            await checkbox.click();
            const isSelected = await checkbox.isSelected();
            assert(isSelected);
        });

        it('should click a radio input', async () => {
            // Click a radio input.
            //
            // Example HTML:
            //
            //     <input type="radio" id="radio-example-1-option-1-id">
            //
            const radio = await $('#radio-example-1-option-1-id');
            const outerHTML = await radio.getHTML();
            console.log(outerHTML);
            await radio.click();
            const isSelected = await radio.isSelected();
            assert(isSelected);
        });

        it('should choose a select input option', async () => {
            // Choose a select input option.
            //
            // Example HTML:
            //
            //     <select id="select-example-1-id">
            //       <option>alfa</option>
            //       <option>bravo</option>
            //       <option>charlie</option>
            //     </select>
            //
            const selectElement = await $('#select-example-1-id');
            const outerHTML = await selectElement.getHTML();
            console.log(outerHTML);
            await selectElement.selectByIndex(0);
            const value = await selectElement.getValue();
            console.log('Selected value:', value);
            // Index 0 is <option id="select-example-1-option-1-id" value="a">alfa</option>.
            assert.strictEqual(value, 'a');
        });

    });

});
