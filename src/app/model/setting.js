"use strict";

const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema(
    {
        carousel: [{
            type: String,
        }],
        videos: [
            {
                url: {
                    type: String,
                },
                product: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product",
                },
                productName: {
                    type: String
                },
            }
        ],
        modelCard: [{
            url: {
                type: String,
            },
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
            },
        }],

    },
    {
        timestamps: true,
    }
);
settingSchema.set("toJSON", {
    getters: true,
    virtuals: false,
    transform: (doc, ret, options) => {
        delete ret.__v;
        return ret;
    },
});


module.exports = mongoose.model("Setting", settingSchema);
