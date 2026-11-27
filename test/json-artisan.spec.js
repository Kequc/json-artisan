'use strict';
const mocha = require('mocha');
const expect = require('chai').expect;

const artisan = require('../lib/json-artisan');

describe('artisan', function () {
    describe('Empty', function () {
        it('returns empty objct on no valid input', function () {
            expect(artisan()).to.eql({});
            expect(artisan(1, 2)).to.eql({});
            expect(artisan('hi', 'oops')).to.eql({});
            expect(artisan(null, null)).to.eql({});
            expect(artisan(['10'], ['11'])).to.eql({});
        });
        it('does not break on empty target', function () {
            const source = { hello: 0 };
            const result = artisan(undefined, source);
            expect(result).to.eql(source);
        });
        it('does not break on non-object target', function () {
            const source = { hello: 1 };
            const result = artisan('foo', source);
            expect(result).to.eql(source);
        });
        it('sets null', function () {
            const target = { hello: 'temp' };
            const source = { hello: null };
            const result = artisan(target, source);
            expect(result).to.equal(target);
            expect(result).to.eql(source);
        });
        it('removes undefined values', function () {
            const target = { existing: 'data' };
            const source = { hello: 0, cat: 'dog', existing: undefined };
            const result = artisan(target, source);
            expect(result).to.equal(target);
            expect(result).to.eql({ hello: 0, cat: 'dog' });
        });
    });
    describe('Object', function () {
        it('merges the source with the target', function () {
            const target = { existing: 'data' };
            const source = { hello: 0, cat: 'dog', existing: 'overwritten' };
            const result = artisan(target, source);
            expect(result).to.equal(target);
            expect(result).to.eql({ existing: 'overwritten', hello: 0, cat: 'dog' });
        });
        it('deep merges the source with the target', function () {
            const target = { existing: 'data', deep: { hey: 'there!', num: 21 } };
            const source = { hello: 0, cat: 'dog', deep: { hey: 'overwritten' } };
            const result = artisan(target, source);
            expect(result).to.equal(target);
            expect(result).to.eql({ existing: 'data', hello: 0, cat: 'dog', deep: { hey: 'overwritten', num: 21 } });
        });
        it('overwrites arrays with objects', function () {
            const target = { existing: ['data'] };
            const source = { existing: { hmm: 'overwritten' } };
            const result = artisan(target, source);
            expect(result).to.equal(target);
            expect(result).to.eql(source);
        });
        it('does not merge into the target prototype', function () {
            const prototype = {};
            const target = Object.create(prototype);
            const source = JSON.parse('{"__proto__":{"marker":true},"value":1}');

            expect(artisan(target, source)).to.equal(target);
            expect(Object.getPrototypeOf(target)).to.equal(prototype);
            expect(Object.keys(prototype)).to.eql([]);
            expect(Object.keys(target)).to.eql(['value']);
            expect(target.value).to.equal(1);
        });
        it('ignores prototype keys inside objects and arrays', function () {
            const source = JSON.parse('{"nested":{"__proto__":null},"items":[{"__proto__":null}]}');
            const result = artisan({}, source);

            expect(Object.getPrototypeOf(result.nested)).to.equal(Object.prototype);
            expect(Object.getPrototypeOf(result.items[0])).to.equal(Object.prototype);
            expect(Object.keys(result.nested)).to.eql([]);
            expect(Object.keys(result.items[0])).to.eql([]);
        });
        it('writes own values without merging inherited objects or invoking inherited setters', function () {
            const prototype = {
                nested: { value: 'original' },
                set label(value) { throw new Error('Inherited setter called'); }
            };
            const target = Object.create(prototype);
            const source = { nested: { value: 'updated' }, label: 'own value' };

            const result = artisan(target, source);
            expect(prototype.nested.value).to.equal('original');
            expect(Object.keys(result)).to.eql(['nested', 'label']);
            expect(result.nested.value).to.equal('updated');
            expect(result.label).to.equal('own value');
        });
        it('deep merges JSON objects with constructor fields', function () {
            const target = JSON.parse('{"constructor":"old","nested":{"constructor":{"keep":true}}}');
            const source = JSON.parse('{"constructor":"new","nested":{"constructor":{"add":true},"prototype":"data"}}');
            const expected = {
                constructor: 'new',
                nested: { constructor: { keep: true, add: true }, prototype: 'data' }
            };

            expect(artisan(target, source)).to.equal(target);
            expect(target).to.eql(expected);
            expect(Object.getPrototypeOf(target)).to.equal(Object.prototype);
        });
    });
    describe('Array', function () {
        it('overwrites a target non-array', function () {
            const target = { array: 200 };
            const source = { array: ['new one', 11] };
            const result = artisan(target, source);
            expect(result).to.equal(target);
            expect(result).to.eql(source);
        });
        it('overwrits a target array with source', function () {
            const target = { array: ['hello', 'there'] };
            const source = { array: ['new'] };
            const result = artisan(target, source);
            expect(result).to.equal(target);
            expect(result).to.eql(source);
        });
        it('overwrites a target array even when deep', function () {
            const target = { array: [{ deep: 'object', number: 21 }] };
            const source = { array: [{ deep: 'overwritten' }] };
            const result = artisan(target, source);
            expect(result).to.equal(target);
            expect(result).to.eql(source);
        });
    });
    describe('Function', function () {
        it('delivers the old value', function () {
            const old = 'hi';
            const func = (value) => {
                expect(value).to.equal(old);
            };
            artisan({ old }, { old: func });
        });
        it('delivers objects', function () {
            const old = { what: 'up' };
            const func = (value) => {
                expect(value).to.equal(old);
            };
            artisan({ old }, { old: func });
        });
        it('delivers arrays', function () {
            const old = ['array content', 111];
            const func = (value) => {
                expect(value).to.equal(old);
            };
            artisan({ old }, { old: func });
        });
        it('runs inside arrays with undefined', function () {
            const func = (value) => {
                expect(value).to.equal(undefined);
            };
            artisan({ old: ['no'] }, { old: [func] });
        });
    });
});
