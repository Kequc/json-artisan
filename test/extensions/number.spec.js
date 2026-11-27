'use strict';
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const $ = require('../../lib/extensions');

describe('Number extension', function () {
    describe('Inc', function () {
        const operation = $.Number.Inc;
        it('increments a number', function () {
            assert.strictEqual(operation()(20), 21);
            assert.strictEqual(operation()(1), 2);
            assert.strictEqual(operation(2)(20), 22);
            assert.strictEqual(operation(30)(1), 31);
        });
        it('sets a default on invalid data', function () {
            assert.strictEqual(operation()(undefined), 1);
            assert.strictEqual(operation()('string'), 1);
            assert.strictEqual(operation(2)(undefined), 2);
            assert.strictEqual(operation(30)([2]), 30);
        });
    });
    describe('Dec', function () {
        const operation = $.Number.Dec;
        it('decrements a number', function () {
            assert.strictEqual(operation()(20), 19);
            assert.strictEqual(operation()(1), 0);
            assert.strictEqual(operation(2)(20), 18);
            assert.strictEqual(operation(30)(1), -29);
        });
        it('sets a default on invalid data', function () {
            assert.strictEqual(operation()(undefined), -1);
            assert.strictEqual(operation()('string'), -1);
            assert.strictEqual(operation(2)(undefined), -2);
            assert.strictEqual(operation(30)([2]), -30);
        });
    });
    describe('Mul', function () {
        const operation = $.Number.Mul;
        it('multiplies a number', function () {
            assert.strictEqual(operation()(20), 20);
            assert.strictEqual(operation()(1), 1);
            assert.strictEqual(operation(2)(20), 40);
            assert.strictEqual(operation(30)(1), 30);
        });
        it('sets a default on invalid data', function () {
            assert.strictEqual(operation()(undefined), 0);
            assert.strictEqual(operation()('string'), 0);
            assert.strictEqual(operation(2)(undefined), 0);
            assert.strictEqual(operation(30)([2]), 0);
        });
    });
    describe('Div', function () {
        const operation = $.Number.Div;
        it('divides a number', function () {
            assert.strictEqual(operation()(20), 20);
            assert.strictEqual(operation()(1), 1);
            assert.strictEqual(operation(2)(20), 10);
            assert.strictEqual(operation(30)(300), 10);
        });
        it('sets a default on invalid data', function () {
            assert.strictEqual(operation()(undefined), 0);
            assert.strictEqual(operation()('string'), 0);
            assert.strictEqual(operation(2)(undefined), 0);
            assert.strictEqual(operation(30)([2]), 0);
        });
    });
    describe('Max', function () {
        const operation = $.Number.Max;
        it('returns the largest number', function () {
            assert.strictEqual(operation()(20), 20);
            assert.strictEqual(operation()(1), 1);
            assert.strictEqual(operation(2)(20), 20);
            assert.strictEqual(operation(30)(1), 30);
        });
        it('sets a default on invalid data', function () {
            assert.strictEqual(operation()(undefined), 0);
            assert.strictEqual(operation()('string'), 0);
            assert.strictEqual(operation(2)(undefined), 2);
            assert.strictEqual(operation(30)([2]), 30);
        });
    });
    describe('Min', function () {
        const operation = $.Number.Min;
        it('returns the smallest number', function () {
            assert.strictEqual(operation()(20), 0);
            assert.strictEqual(operation()(1), 0);
            assert.strictEqual(operation(2)(20), 2);
            assert.strictEqual(operation(30)(1), 1);
        });
        it('sets a default on invalid data', function () {
            assert.strictEqual(operation()(undefined), 0);
            assert.strictEqual(operation()('string'), 0);
            assert.strictEqual(operation(2)(undefined), 2);
            assert.strictEqual(operation(30)([2]), 30);
        });
    });
});
