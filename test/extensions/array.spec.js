'use strict';
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const $ = require('../../lib/extensions');

describe('Array extension', function () {
    describe('Concat', function () {
        const operation = $.Array.Concat;
        it('appends items to an array', function () {
            assert.deepStrictEqual(operation()(['hello']), ['hello']);
            assert.deepStrictEqual(operation('test')([]), ['test']);
            assert.deepStrictEqual(operation('cat')([0, 'tammy']), [0, 'tammy', 'cat']);
            assert.deepStrictEqual(operation('dog', 22)(['bill']), ['bill', 'dog', 22]);
        });
        it('sets a default on invalid data', function () {
            assert.deepStrictEqual(operation()(undefined), []);
            assert.deepStrictEqual(operation()('string'), []);
            assert.deepStrictEqual(operation('cat')(undefined), ['cat']);
            assert.deepStrictEqual(operation('dog')(2), ['dog']);
        });
    });
    describe('AddToSet', function () {
        const operation = $.Array.AddToSet;
        it('appends items to an array if missing', function () {
            assert.deepStrictEqual(operation()(['hello']), ['hello']);
            assert.deepStrictEqual(operation('test')([]), ['test']);
            assert.deepStrictEqual(operation('cat')([0, 'tammy']), [0, 'tammy', 'cat']);
            assert.deepStrictEqual(operation('dog', 22)([22, 'bill', 'bill']), [22, 'bill', 'bill', 'dog']);
        });
        it('sets a default on invalid data', function () {
            assert.deepStrictEqual(operation()(undefined), []);
            assert.deepStrictEqual(operation()('string'), []);
            assert.deepStrictEqual(operation('cat')(undefined), ['cat']);
            assert.deepStrictEqual(operation('dog')(2), ['dog']);
        });
    });
    describe('Splice', function () {
        const operation = $.Array.Splice;
        it('splices an array', function () {
            assert.deepStrictEqual(operation()(['hello']), ['hello']);
            assert.deepStrictEqual(operation(3, 0, 'test')([]), ['test']);
            assert.deepStrictEqual(operation(2, 0, 'cat')([0, 'foo', 'tammy']), [0, 'foo', 'cat', 'tammy']);
            assert.deepStrictEqual(operation(1, 2, 'cat')([0, 'foo', 'tammy']), [0, 'cat']);
            assert.deepStrictEqual(operation(1, 0, 'dog', 22)(['bill']), ['bill', 'dog', 22]);
        });
        it('sets a default on invalid data', function () {
            assert.deepStrictEqual(operation()(undefined), []);
            assert.deepStrictEqual(operation(3, 0, 'test')('string'), ['test']);
            assert.deepStrictEqual(operation(2, 0, 'cat')(undefined), ['cat']);
            assert.deepStrictEqual(operation(1, 2, 'cat')(undefined), ['cat']);
            assert.deepStrictEqual(operation(1, 0, 'dog')(2), ['dog']);
        });
    });
    describe('Map', function () {
        const operation = $.Array.Map;
        it('runs the provided function for each item', function () {
            assert.deepStrictEqual(operation()(['hello']), [undefined]);
            assert.deepStrictEqual(operation(value => value + 'test')(['hmm', 'hm']), ['hmmtest', 'hmtest']);
            assert.deepStrictEqual(operation(value => 'cat')([0, 'tammy']), ['cat', 'cat']);
            assert.deepStrictEqual(operation(value => ['dog', 22])(['bill']), [['dog', 22]]);
        });
        it('sets a default on invalid data', function () {
            assert.deepStrictEqual(operation()(undefined), []);
            assert.deepStrictEqual(operation(value => value + 'test')('string'), []);
            assert.deepStrictEqual(operation(value => 'cat')(undefined), []);
            assert.deepStrictEqual(operation(value => ['dog', 22])(2), []);
        });
    });
});
