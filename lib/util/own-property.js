'use strict';

const hasOwn = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

const getOwn = (object, key) => hasOwn(object, key) ? object[key] : undefined;

const setOwn = (object, key, value) => {
    if (hasOwn(object, key)) {
        object[key] = value;
    } else {
        Object.defineProperty(object, key, {
            value,
            writable: true,
            enumerable: true,
            configurable: true
        });
    }
};

module.exports = { getOwn, setOwn };
