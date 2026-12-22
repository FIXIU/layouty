const Reservation = require('../models/reservationModel');
const Resource = require('../models/resourceModel');

exports.newForm = async (req, res) => {
    res.render('pages/reservations/new', {
        resources: await Resource.getAllResources(),
        form: req.cookies,
        error: null
    });
};

exports.create = async (req, res) => {
    const { resourceId, start, end } = req.body;

    if (!req.session.user) {
        res.cookie('resourceId', resourceId);
        res.cookie('start', start);
        res.cookie('end', end);
        return res.redirect('/auth/login');
    }

    const startDate = new Date(start);
    const endDate = new Date(end);
    let error = null;

    if (!(endDate > startDate)) {
        error = 'Niepoprawny termin';
    } else if (await Reservation.findOverlapping(resourceId, startDate, endDate)) {
        error = 'Ten termin jest już zajęty';
    }

    if (error) {
        return res.render('pages/reservations/new', {
            resources: await Resource.getAllResources(),
            form: req.body,
            error
        });
    }

    const resource = await Resource.findResourceById(resourceId);
    await Reservation.createReservation({
        resourceId,
        resourceName: resource.name,
        userId: req.session.user.id,
        start: startDate,
        end: endDate
    });

    res.clearCookie('resourceId');
    res.clearCookie('start');
    res.clearCookie('end');
    res.redirect('/reservations/list');
};

exports.list = async (req, res) => {
    res.render('pages/reservations/list', {
        reservations: await Reservation.getAllReservations()
    });
};
