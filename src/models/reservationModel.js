const { getDB } = require('../data/db');

function createReservation(reservation) {
    return getDB().collection('reservations').insertOne(reservation);
}

function getAllReservations() {
    return getDB().collection('reservations').find().sort({ start: 1 }).toArray();
}

async function findOverlapping(resourceId, start, end) {
    const reservations = await getDB().collection('reservations').find({ resourceId }).toArray();
    return reservations.find(r => r.start < end && r.end > start);
}

module.exports = { createReservation, getAllReservations, findOverlapping };
