'use strict';
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const artisan = require('../lib/json-artisan');

describe('artisan', function () {
    describe('Empty', function () {
        it('returns empty objct on no valid input', function () {
            assert.deepStrictEqual(artisan(), {});
            assert.deepStrictEqual(artisan(1, 2), {});
            assert.deepStrictEqual(artisan('hi', 'oops'), {});
            assert.deepStrictEqual(artisan(null, null), {});
            assert.deepStrictEqual(artisan(['10'], ['11']), {});
        });
        it('does not break on empty target', function () {
            const source = { hello: 0 };
            const result = artisan(undefined, source);
            assert.deepStrictEqual(result, source);
        });
        it('does not break on non-object target', function () {
            const source = { hello: 1 };
            const result = artisan('foo', source);
            assert.deepStrictEqual(result, source);
        });
        it('sets null', function () {
            const target = { hello: 'temp' };
            const source = { hello: null };
            const result = artisan(target, source);
            assert.strictEqual(result, target);
            assert.deepStrictEqual(result, source);
        });
        it('removes undefined values', function () {
            const target = { existing: 'data' };
            const source = { hello: 0, cat: 'dog', existing: undefined };
            const result = artisan(target, source);
            assert.strictEqual(result, target);
            assert.deepStrictEqual(result, { hello: 0, cat: 'dog' });
        });
    });
    describe('Object', function () {
        it('merges the source with the target', function () {
            const target = { existing: 'data' };
            const source = { hello: 0, cat: 'dog', existing: 'overwritten' };
            const result = artisan(target, source);
            assert.strictEqual(result, target);
            assert.deepStrictEqual(result, { existing: 'overwritten', hello: 0, cat: 'dog' });
        });
        it('deep merges the source with the target', function () {
            const target = { existing: 'data', deep: { hey: 'there!', num: 21 } };
            const source = { hello: 0, cat: 'dog', deep: { hey: 'overwritten' } };
            const result = artisan(target, source);
            assert.strictEqual(result, target);
            assert.deepStrictEqual(result, { existing: 'data', hello: 0, cat: 'dog', deep: { hey: 'overwritten', num: 21 } });
        });
        it('overwrites arrays with objects', function () {
            const target = { existing: ['data'] };
            const source = { existing: { hmm: 'overwritten' } };
            const result = artisan(target, source);
            assert.strictEqual(result, target);
            assert.deepStrictEqual(result, source);
        });
        it('does not merge into the target prototype', function () {
            const prototype = {};
            const target = Object.create(prototype);
            const source = JSON.parse('{"__proto__":{"marker":true},"value":1}');

            assert.strictEqual(artisan(target, source), target);
            assert.strictEqual(Object.getPrototypeOf(target), prototype);
            assert.deepStrictEqual(Object.keys(prototype), []);
            assert.deepStrictEqual(Object.keys(target), ['value']);
            assert.strictEqual(target.value, 1);
        });
        it('ignores prototype keys inside objects and arrays', function () {
            const source = JSON.parse('{"nested":{"__proto__":null},"items":[{"__proto__":null}]}');
            const result = artisan({}, source);

            assert.strictEqual(Object.getPrototypeOf(result.nested), Object.prototype);
            assert.strictEqual(Object.getPrototypeOf(result.items[0]), Object.prototype);
            assert.deepStrictEqual(Object.keys(result.nested), []);
            assert.deepStrictEqual(Object.keys(result.items[0]), []);
        });
        it('writes own values without merging inherited objects or invoking inherited setters', function () {
            const prototype = {
                nested: { value: 'original' },
                set label(value) { throw new Error('Inherited setter called'); }
            };
            const target = Object.create(prototype);
            const source = { nested: { value: 'updated' }, label: 'own value' };

            const result = artisan(target, source);
            assert.strictEqual(prototype.nested.value, 'original');
            assert.deepStrictEqual(Object.keys(result), ['nested', 'label']);
            assert.strictEqual(result.nested.value, 'updated');
            assert.strictEqual(result.label, 'own value');
        });
        it('deep merges JSON objects with constructor fields', function () {
            const target = JSON.parse('{"constructor":"old","nested":{"constructor":{"keep":true}}}');
            const source = JSON.parse('{"constructor":"new","nested":{"constructor":{"add":true},"prototype":"data"}}');
            const expected = {
                constructor: 'new',
                nested: { constructor: { keep: true, add: true }, prototype: 'data' }
            };

            assert.strictEqual(artisan(target, source), target);
            assert.deepStrictEqual(target, expected);
            assert.strictEqual(Object.getPrototypeOf(target), Object.prototype);
        });
    });
    describe('Array', function () {
        it('overwrites a target non-array', function () {
            const target = { array: 200 };
            const source = { array: ['new one', 11] };
            const result = artisan(target, source);
            assert.strictEqual(result, target);
            assert.deepStrictEqual(result, source);
        });
        it('overwrits a target array with source', function () {
            const target = { array: ['hello', 'there'] };
            const source = { array: ['new'] };
            const result = artisan(target, source);
            assert.strictEqual(result, target);
            assert.deepStrictEqual(result, source);
        });
        it('overwrites a target array even when deep', function () {
            const target = { array: [{ deep: 'object', number: 21 }] };
            const source = { array: [{ deep: 'overwritten' }] };
            const result = artisan(target, source);
            assert.strictEqual(result, target);
            assert.deepStrictEqual(result, source);
        });
    });
    describe('Function', function () {
        it('delivers the old value', function () {
            const old = 'hi';
            const func = (value) => {
                assert.strictEqual(value, old);
            };
            artisan({ old }, { old: func });
        });
        it('delivers objects', function () {
            const old = { what: 'up' };
            const func = (value) => {
                assert.strictEqual(value, old);
            };
            artisan({ old }, { old: func });
        });
        it('delivers arrays', function () {
            const old = ['array content', 111];
            const func = (value) => {
                assert.strictEqual(value, old);
            };
            artisan({ old }, { old: func });
        });
        it('runs inside arrays with undefined', function () {
            const func = (value) => {
                assert.strictEqual(value, undefined);
            };
            artisan({ old: ['no'] }, { old: [func] });
        });
    });
});
