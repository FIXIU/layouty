const { ObjectId } = require('mongodb');
const { getDB } = require('../data/db');

function createResource(resource) {
    return getDB().collection('resources').insertOne(resource);
}

function getAllResources() {
    return getDB().collection('resources').find().toArray();
}

function findResourceById(id) {
    return getDB().collection('resources').findOne({ _id: new ObjectId(id) });
}

module.exports = { createResource, getAllResources, findResourceById };
