// shoppingListManager.test.js
const { addItem, getItems, clearList } = require('../src/shoppingListManager');

test('addItem should add a valid item to the list', () => {
    // Pass a regular string to addItem
    addItem('Apples');

    // Verify: Expect 'Apples' to be in the list
    expect(getItems()).toContain('Apples');
});

test('addItem should ignore empty strings', () => {
    // Pass an empty string to addItem
    addItem('');

    // Verify: Expect the list not to contain an empty string
    expect(getItems()).not.toContain('');
});

test('addItem should ignore non-string inputs', () => {
    // Pass a non-string (number) to addItem
    addItem(123);

    // Verify: Expect the list not to contain the number 123
    expect(getItems()).not.toContain(123);
});

test('addItem should trim whitespace from valid strings', () => {
    // Pass a string with whitespace to addItem
    addItem('   Bananas   ');

    // Verify: Expect 'Bananas' to be in the list without extra whitespace
    expect(getItems()).toContain('Bananas');
});

test('addItem should ignore invalid inputs', () => {
    // Array of invalid inputs
    const invalidInputs = ['', '   ', null, undefined, 123, {}, []];

    // Pass each invalid input to addItem
    invalidInputs.forEach(input => {
        addItem(input);
    });

    // Verify: Expect none of the invalid inputs to be added to the list
    invalidInputs.forEach(input => {
        expect(getItems()).not.toContain(input);
    });
});

test('clearList should remove all items from the list', () => {
    clearList();
    expect(getItems()).toEqual([]);
});