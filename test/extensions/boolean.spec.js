'use strict';
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const $ = require('../../lib/extensions');

describe('Boolean extension', function () {
    describe('Toggle', function () {
        const operation = $.Boolean.Toggle;
        it('toogles a boolean', function () {
            assert.strictEqual(operation()(false), true);
            assert.strictEqual(operation()(true), false);
            assert.strictEqual(operation(true)(false), true);
            assert.strictEqual(operation(false)(true), false);
        });
        it('sets a default on invalid data', function () {
            assert.strictEqual(operation()(undefined), true);
            assert.strictEqual(operation()('string'), true);
            assert.strictEqual(operation(false)(undefined), false);
            assert.strictEqual(operation(true)([2]), true);
        });
    });
});
