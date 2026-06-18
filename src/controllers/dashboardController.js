const User = require("../models/User");
const Store = require("../models/Store");
const Rating = require("../models/Rating");

const getDashboardStats = async (req, res) => {
    try {

        const totalUsers = await User.count();

        const totalStores = await Store.count();

        const totalRatings = await Rating.count();

        res.status(200).json({
            success: true,
            data: {
                totalUsers,
                totalStores,
                totalRatings
            }
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getDashboardStats
};