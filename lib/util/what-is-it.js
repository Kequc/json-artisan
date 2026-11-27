'use strict';

const whatIsIt = (thing) => {
    if (thing === undefined) return 'undefined';
    if (thing === null) return 'null';
    // Look for a type's actual prototype without reading data properties on the value.
    let prototype = Object.getPrototypeOf(thing);
    while (prototype !== null) {
        const descriptor = Object.getOwnPropertyDescriptor(prototype, 'constructor');
        const constructor = descriptor && descriptor.value;
        if (typeof constructor === 'function' && constructor.prototype === prototype) {
            switch (constructor) {
                case String: return 'string';
                case Number: return 'number';
                case Boolean: return 'boolean';
                case Array: return 'array';
                case Function: return 'function';
                case Object: return 'object';
                default: return 'unknown';
            }
        }
        prototype = Object.getPrototypeOf(prototype);
    }
    return typeof thing === 'object' ? 'object' : 'unknown';
};

module.exports = whatIsIt;
