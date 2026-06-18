const Store = require("../models/Store");
const Rating = require("../models/Rating");
const User = require("../models/User");
const { fn, col } = require("sequelize");

const getStoreOwnerDashboard = async (req, res) => {
    try {

        const storeId = req.params.storeId;

        const store = await Store.findByPk(storeId, {
            include: [
                {
                    model: Rating,
                    include: [
                        {
                            model: User,
                            attributes: ["id", "name", "email"]
                        }
                    ]
                }
            ]
        });

        if (!store) {
            return res.status(404).json({
                success: false,
                message: "Store not found"
            });
        }

        const avgRating = await Rating.aggregate(
            "rating",
            "avg",
            {
                where: {
                    store_id: storeId
                }
            }
        );

        res.status(200).json({
            success: true,
            storeName: store.name,
            averageRating: Number(avgRating || 0).toFixed(2),
            ratings: store.Ratings
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {getStoreOwnerDashboard};