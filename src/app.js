require('dotenv').config();
const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const layouts = require('express-ejs-layouts');
const path = require('path');
const { connectDB } = require('./data/db');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(layouts);
app.set('layout', 'layouts/main');

app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

app.use((req, res, next) => {
    res.locals.session = req.session;
    res.locals.theme = req.cookies.theme || 'light';
    next();
});

app.get('/', (req, res) => {
    res.redirect('/reservations/new');
});

app.get('/theme/:theme', (req, res) => {
    res.cookie('theme', req.params.theme, { maxAge: 1000 * 60 * 60 * 24 * 30 });
    res.redirect('/');
});

app.use('/auth', require('./routes/authRoutes'));
app.use('/resources', require('./routes/resourceRoutes'));
app.use('/reservations', require('./routes/reservationRoutes'));

connectDB().then(() => {
    app.listen(process.env.PORT, () => {
        console.log(`http://localhost:${process.env.PORT}`);
    });
}).catch(error => {
    console.log('połączenie z baza nie zadziałało z przyczyną: ', error);
    process.exit(1);
});
