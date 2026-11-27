'use strict';
const assert = require('node:assert/strict');
const { beforeEach, describe, it } = require('node:test');

const artisan = require('../lib/index');
const { $, whatIsIt } = artisan;

describe('library', function () {
    describe('Little things', function () {
        it('exposes $ and whatIsIt', function () {
            assert.strictEqual(artisan.$, $);
            assert.strictEqual(artisan.whatIsIt, whatIsIt);
        });
        it('runs example from the readme', function () {
            const result = artisan({
                name: 'ruddiger',
                age: 37,
                pets: {
                    dogs: ['murphey'],
                    cats: ['tammy', 'jupiter']
                }
            }, {
                age: 27,
                pets: {
                    cats: ['jupiter', 'felix']
                }
            }, {
                age: 28,
                canDraw: true
            });
            const expected = {
                name: 'ruddiger',
                age: 28,
                pets: {
                    dogs: ['murphey'],
                    cats: ['jupiter', 'felix'],
                },
                canDraw: true
            };
            assert.deepStrictEqual(result, expected);
        });
    });
    describe('Operations', function () {
        let target;
        beforeEach(function () {
            target = {
                hello: [{ what: 'is up', cat: 22 }],
                deep: {
                    something: { here: 11 },
                    income: {
                        '2016': { nov: 2600, dec: 2600 },
                        '2017': { jan: 2850, feb: 3000, mar: 3000, apr: 3000, may: 3000 }
                    },
                    auto: 'torus',
                    year: 2011,
                    cats: ['tammy', 'felix']
                },
                isParent: true,
                canPaint: false,
                name: 'ruddiger',
                age: 27
            };
        });
        it('can deep extend complex objects', function () {
            const myBuffer = Buffer.alloc(100);
            const source = {
                hello: undefined,
                deep: {
                    something: { here: 21, area51: 'ufo' },
                    income: { '2017': { jun: 2750 } },
                    auto: 'mercedes',
                    year: 2015,
                    cats: ['tammy', 'felix', 'rex'],
                    myBuffer,
                },
                canPaint: true
            };
            const expected = {
                deep: {
                    something: { here: 21, area51: 'ufo' },
                    income: {
                        '2016': { nov: 2600, dec: 2600 },
                        '2017': { jan: 2850, feb: 3000, mar: 3000, apr: 3000, may: 3000, jun: 2750 }
                    },
                    auto: 'mercedes',
                    year: 2015,
                    cats: ['tammy', 'felix', 'rex'],
                    myBuffer
                },
                isParent: true,
                canPaint: true,
                name: 'ruddiger',
                age: 27
            };
            assert.deepStrictEqual(artisan(target, source), expected);
        });
        it('can do neat things with extensions', function () {
            const source = {
                hello: [{ overwritten: 'stuff' }, { hey: '!' }],
                deep: {
                    income: $.Object.Set({
                        '2015': { nov: 2600, dec: 2600 },
                        '2016': { jan: 2850, feb: 3000, mar: 3000, apr: 3000, may: 3000, jun: 2750 }
                    }),
                    cats: $.Array.Map($.String.Append('cat', '-'))
                },
                isParent: $.Boolean.Toggle(),
                age: $.Number.Inc()
            };
            const expected = {
                hello: [{ overwritten: 'stuff' }, { hey: '!' }],
                deep: {
                    something: { here: 11 },
                    income: {
                        '2015': { nov: 2600, dec: 2600 },
                        '2016': { jan: 2850, feb: 3000, mar: 3000, apr: 3000, may: 3000, jun: 2750 }
                    },
                    auto: 'torus',
                    year: 2011,
                    cats: ['tammy-cat', 'felix-cat']
                },
                isParent: false,
                canPaint: false,
                name: 'ruddiger',
                age: 28
            };
            assert.deepStrictEqual(artisan(target, source), expected);
        });
    });
});
