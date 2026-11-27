'use strict';
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const whatIsIt = require('../../lib/util/what-is-it');

describe('whatIsIt', function () {
    describe('Null and undefined', function () {
        it('correctly detects empty values', function () {
            assert.strictEqual(whatIsIt(null), 'null');
            assert.strictEqual(whatIsIt(undefined), 'undefined');
            assert.strictEqual(whatIsIt(), 'undefined');
        })
    });
    describe('String', function () {
        it('correctly detects strings', function () {
            assert.strictEqual(whatIsIt('hello'), 'string');
            assert.strictEqual(whatIsIt(new String()), 'string');
            assert.strictEqual(whatIsIt('new\nline and spaces'), 'string');
            assert.strictEqual(whatIsIt('11'), 'string');
            assert.strictEqual(whatIsIt(''), 'string');
        })
    });
    describe('Number', function () {
        it('correctly detects numbers', function () {
            assert.strictEqual(whatIsIt(100), 'number');
            assert.strictEqual(whatIsIt(new Number()), 'number');
            assert.strictEqual(whatIsIt(0), 'number');
        })
    });
    describe('Boolean', function () {
        it('correctly detects booleans', function () {
            assert.strictEqual(whatIsIt(true), 'boolean');
            assert.strictEqual(whatIsIt(false), 'boolean');
            assert.strictEqual(whatIsIt(new Boolean()), 'boolean');
        })
    });
    describe('Array', function () {
        it('correctly detects arrays', function () {
            assert.strictEqual(whatIsIt(['test', 1234]), 'array');
            assert.strictEqual(whatIsIt(['string']), 'array');
            assert.strictEqual(whatIsIt([undefined]), 'array');
            assert.strictEqual(whatIsIt([null]), 'array');
            assert.strictEqual(whatIsIt(new Array()), 'array');
            assert.strictEqual(whatIsIt([function () {}]), 'array');
            assert.strictEqual(whatIsIt([]), 'array');
        })
    });
    describe('Function', function () {
        it('correctly detects functions', function () {
            assert.strictEqual(whatIsIt(() => {}), 'function');
            assert.strictEqual(whatIsIt((value) => { return 11; }), 'function');
            assert.strictEqual(whatIsIt(function () {}), 'function');
            assert.strictEqual(whatIsIt(function (value) { return 'str'; }), 'function');
            assert.strictEqual(whatIsIt(new Function()), 'function');
            assert.strictEqual(whatIsIt(value => []), 'function');
        })
    });
    describe('Object', function () {
        it('correctly detects objects', function () {
            assert.strictEqual(whatIsIt({ test: 'yay', cat: function () {} }), 'object');
            assert.strictEqual(whatIsIt({ number: 113 }), 'object');
            assert.strictEqual(whatIsIt(new Object()), 'object');
            assert.strictEqual(whatIsIt({ '0': 'cats', '1': 'dogs' }), 'object');
            assert.strictEqual(whatIsIt({}), 'object');
        })
        it('treats constructor as ordinary data on JSON objects', function () {
            assert.strictEqual(whatIsIt(JSON.parse('{"constructor":null}')), 'object');
            assert.strictEqual(whatIsIt(JSON.parse('{"constructor":{"name":"Example"}}')), 'object');
        });
    });
    describe('Other', function () {
        it('correctly defaults unknown', function () {
            assert.strictEqual(whatIsIt(Buffer.alloc(100)), 'unknown');
        })
    });
});
