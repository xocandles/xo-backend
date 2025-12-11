const mongoose = require("mongoose");
const Fragrance = mongoose.model("Fragrance");
const response = require("./../responses");



module.exports = {

    createFragrance: async (req, res) => {
        try {
            const payload = req?.body || {};
            payload.posted_by = req.user.id;
            let cat = new Fragrance(payload);
            await cat.save();
            return response.ok(res, { message: 'Fragrance added successfully' });
        } catch (error) {
            return response.error(res, error);
        }
    },

    getFragrance: async (req, res) => {
        try {
            // let category = await Category.find();
            let fragrance = await Fragrance.aggregate([
                {
                    $group: { _id: "$brand", category: { $push: "$$ROOT" } }
                },

            ]).sort({ '_id': -1 });
            return response.ok(res, fragrance);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getAllFragrance: async (req, res) => {
        try {
            let fragrance = await Fragrance.find().sort({ 'createdAt': -1 });
            // let category = await Category.aggregate([
            //     {
            //         $group: { _id: "$brand", category: { $push: "$$ROOT" } }
            //     },

            // ]).sort({ '_id': -1 });
            return response.ok(res, fragrance);
        } catch (error) {
            return response.error(res, error);
        }
    },


    getPopularFragrance: async (req, res) => {
        try {
            let fragrance = await Fragrance.aggregate([
                {
                    $match: { popular: true }
                },
                {
                    $lookup: {
                        from: 'products',
                        localField: '_id',
                        foreignField: 'category',
                        as: 'products',
                        pipeline: [
                            {
                                $limit: 2
                            },
                            {
                                $project: {
                                    "varients": { $arrayElemAt: ["$varients.image", 0] },
                                }
                            },
                            {
                                $project: {
                                    "image": { $arrayElemAt: ["$varients", 0] },
                                }
                            }
                        ]
                    }
                },
                {
                    $project: {
                        "name": 1,
                        "image": 1,
                        "products": 1
                    }
                },
                {
                    $limit: 3
                },
            ]);
            return response.ok(res, fragrance);
        } catch (error) {
            return response.error(res, error);
        }
    },



    getFragranceById: async (req, res) => {
        try {
            let fragrance = await Fragrance.findById(req?.params?.id);
            return response.ok(res, fragrance);
        } catch (error) {
            return response.error(res, error);
        }
    },

    updateFragrance: async (req, res) => {
        try {
            const payload = req?.body || {};
            let fragrance = await Fragrance.findByIdAndUpdate(payload?.id, payload, {
                new: true,
                upsert: true,
            });
            return response.ok(res, fragrance);
        } catch (error) {
            return response.error(res, error);
        }
    },

    deleteFragrance: async (req, res) => {
        try {
            await Fragrance.findByIdAndDelete(req?.params?.id);
            return response.ok(res, { meaasge: "Deleted successfully" });
        } catch (error) {
            return response.error(res, error);
        }
    },

    deleteAllFragrance: async (req, res) => {
        try {
            const newid = req.body.fragrance.map(f => new mongoose.Types.ObjectId(f))
            await Fragrance.deleteMany({ _id: { $in: newid } });
            return response.ok(res, { meaasge: "Deleted successfully" });
        } catch (error) {
            return response.error(res, error);
        }
    },

};