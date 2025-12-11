'use strict';

const mongoose = require('mongoose');
const productrequestchema = new mongoose.Schema({
    // category: [{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: "Category",
    // }],
    productDetail: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
            },
            image: [{
                type: String,
            }],
            color: {
                type: String
            },
            size: {
                type: String
            },
            total: {
                type: Number
            },
            qty: {
                type: Number
            },
            price: {
                type: Number
            },
            fragrance: [{
                type: mongoose.Schema.Types.ObjectId,
                ref: "Fragrance",
            }],
            status: {
                type: String,
                default: 'Pending'
            }
        }
    ],
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    shipping_address: {
        type: Object
    },
    shipping_charge: {
        type: String
    },
    isSafeparcel: {
        type: String
    },
    issign: {
        type: String
    },
    total: {
        type: Number
    }

}, {
    timestamps: true
});

productrequestchema.set('toJSON', {
    getters: true,
    virtuals: false,
    transform: (doc, ret, options) => {
        delete ret.__v;
        return ret;
    }
});

module.exports = mongoose.model('ProductRequest', productrequestchema);