const Store = require("../models/Store");
const Rating = require("../models/Rating");
const User = require("../models/User");

const getStoreOwnerDashboard = async (req, res) => {
    try {

        const ownerId = req.user.id;

        const store = await Store.findOne({
            where: {
                owner_id: ownerId
            },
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
                message: "No store found for this owner"
            });
        }

        const avgRating = await Rating.aggregate(
            "rating",
            "avg",
            {
                where: {
                    store_id: store.id
                }
            }
        );

        const ratings = store.Ratings.map((rating) => ({
            id: rating.id,
            rating: rating.rating,
            user: rating.User?.name,
            email: rating.User?.email
        }));

        res.status(200).json({
            success: true,
            storeName: store.name,
            averageRating: Number(avgRating || 0).toFixed(2),
            ratings
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getStoreOwnerDashboard
};