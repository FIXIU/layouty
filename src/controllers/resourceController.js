const Resource = require('../models/resourceModel');

exports.newForm = (req, res) => {
    res.render('pages/resources/new');
};

exports.create = async (req, res) => {
    await Resource.createResource({
        name: req.body.name
    });
    res.redirect('/reservations/new');
};
