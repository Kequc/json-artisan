'use strict';
const whatIsIt = require('../util/what-is-it');
const { getOwn, setOwn } = require('../util/own-property');

const _isObject = value => whatIsIt(value) === 'object';

function _set(target, source) {
    if (!_isObject(target) || !_isObject(source)) return source;
    for (const key of Object.keys(target)) {
        if (key === '__proto__')
            continue;

        setOwn(source, key, _set(target[key], getOwn(source, key)));
    }
    return source;
}

const Set = (obj = {}) => value => {
    return _set(value, obj);
};

module.exports = {
    Set
};
