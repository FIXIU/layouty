const { getDB } = require('../data/db');

function findUserByEmail(email) {
    return getDB().collection('users').findOne({ email });
}

function createUser(user) {
    return getDB().collection('users').insertOne(user);
}

module.exports = { findUserByEmail, createUser };
