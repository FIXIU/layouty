const crypto = require('crypto');

function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(password + process.env.PEPPER, salt, 64).toString('hex');
    return `${salt}:${hash}`;
}

function verifyPassword(password, passwordHash) {
    const [salt, hash] = passwordHash.split(':');
    return crypto.scryptSync(password + process.env.PEPPER, salt, 64).toString('hex') === hash;
}

module.exports = { hashPassword, verifyPassword };
