'use strict';
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const $ = require('../../lib/extensions');

describe('Object extension', function () {
    describe('Set', function () {
        const operation = $.Object.Set;
        it('sets old values undefined', function () {
            assert.deepStrictEqual(operation()({}), {});
            assert.deepStrictEqual(operation()({ test: 'no' }), { test: undefined });
            assert.deepStrictEqual(operation({
                cat: 'tiffany'
            })({
                cat: 'no', deep: { dog: 'rex' }
            }), {
                cat: 'tiffany', deep: undefined
            });
            assert.deepStrictEqual(operation({
                deep: { dog: 'francey' }
            })({
                cat: 'no', deep: { dog: 'rex', foo: 0 }
            }), {
                cat: undefined, deep: { dog: 'francey', foo: undefined }
            });
        });
        it('sets a default on invalid data', function () {
            assert.deepStrictEqual(operation()(undefined), {});
            assert.deepStrictEqual(operation()('string'), {});
            assert.deepStrictEqual(operation({
                cat: 'tiffany'
            })(undefined), {
                cat: 'tiffany'
            });
            assert.deepStrictEqual(operation({
                deep: { dog: 'francey' }
            })([2]), {
                deep: { dog: 'francey' }
            });
        });
        it('preserves the replacement prototype and its inherited values', function () {
            const prototype = { nested: {} };
            const replacement = Object.create(prototype);
            const previous = JSON.parse('{"__proto__":null,"nested":{"old":true}}');
            const result = operation(replacement)(previous);

            assert.strictEqual(Object.getPrototypeOf(result), prototype);
            assert.deepStrictEqual(Object.keys(prototype.nested), []);
            assert.deepStrictEqual(Object.keys(result), ['nested']);
            assert.strictEqual(result.nested, undefined);
        });
    });
});
