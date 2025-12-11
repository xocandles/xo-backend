'use strict';

const mongoose = require('mongoose');
const fregranceSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    ingredients: {
        type: String
    },
}, {
    timestamps: true
});

fregranceSchema.set('toJSON', {
    getters: true,
    virtuals: false,
    transform: (doc, ret, options) => {
        delete ret.__v;
        return ret;
    }
});

module.exports = mongoose.model('Fragrance', fregranceSchema);