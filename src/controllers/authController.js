const User = require('../models/userModel');
const { hashPassword, verifyPassword } = require('../crypto/hash');

exports.loginForm = (req, res) => {
    res.render('pages/auth/login', { layout: 'layouts/auth' });
};

exports.login = async (req, res) => {
    const user = await User.findUserByEmail(req.body.email);
    if (!user) return res.redirect('/auth/login');

    if (!verifyPassword(req.body.password, user.passwordHash)) {
        return res.redirect('/auth/login');
    }

    req.session.user = {
        id: user._id
    };

    res.redirect('/reservations/new');
};

exports.logout = (req, res) => {
    req.session.destroy(() => res.redirect('/auth/login'));
};

exports.registerForm = (req, res) => {
    res.render('pages/auth/register', { layout: 'layouts/auth' });
};

exports.register = async (req, res) => {
    const user = await User.findUserByEmail(req.body.email);
    if (user) return res.redirect('/auth/register');

    await User.createUser({
        email: req.body.email,
        passwordHash: hashPassword(req.body.password)
    });
    res.redirect('/auth/login');
};
