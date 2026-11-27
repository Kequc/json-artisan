'use strict';
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const $ = require('../../lib/extensions');

describe('String extension', function () {
    describe('Append', function () {
        const operation = $.String.Append;
        it('appends a string', function () {
            assert.strictEqual(operation()('hello'), 'hello');
            assert.strictEqual(operation()('test'), 'test');
            assert.strictEqual(operation('tammy')('cat'), 'cattammy');
            assert.strictEqual(operation('bill')('dog'), 'dogbill');
        });
        it('appends a string with separator', function () {
            assert.strictEqual(operation(undefined, '-')('hello'), 'hello-');
            assert.strictEqual(operation(undefined, '/')('test'), 'test/');
            assert.strictEqual(operation('tammy', ', ')('cat'), 'cat, tammy');
            assert.strictEqual(operation('bill', '>')('dog'), 'dog>bill');
        });
        it('sets a default on invalid data', function () {
            assert.strictEqual(operation()(undefined), '');
            assert.strictEqual(operation()(11), '');
            assert.strictEqual(operation('tammy')(undefined), 'tammy');
            assert.strictEqual(operation('bill')(['dog']), 'bill');
        });
    });
    describe('Prepend', function () {
        const operation = $.String.Prepend;
        it('prepends a string', function () {
            assert.strictEqual(operation()('hello'), 'hello');
            assert.strictEqual(operation()('test'), 'test');
            assert.strictEqual(operation('tammy')('cat'), 'tammycat');
            assert.strictEqual(operation('bill')('dog'), 'billdog');
        });
        it('prepends a string with separator', function () {
            assert.strictEqual(operation(undefined, '-')('hello'), '-hello');
            assert.strictEqual(operation(undefined, '/')('test'), '/test');
            assert.strictEqual(operation('tammy', ', ')('cat'), 'tammy, cat');
            assert.strictEqual(operation('bill', '>')('dog'), 'bill>dog');
        });
        it('sets a default on invalid data', function () {
            assert.strictEqual(operation()(undefined), '');
            assert.strictEqual(operation()(11), '');
            assert.strictEqual(operation('tammy')(undefined), 'tammy');
            assert.strictEqual(operation('bill')(['dog']), 'bill');
        });
    });
});
