const Rating = require("../models/Rating");
const { fn, col } = require("sequelize");
const Store = require("../models/Store");

const createRating = async (req, res) => {
    try {
        const { user_id, store_id, rating } = req.body;

        const existingRating = await Rating.findOne({
            where: {
                user_id,
                store_id,
            },
        });

        if (existingRating) {
            await existingRating.update({
                rating,
            });

            return res.status(200).json({
                success: true,
                message: "Rating updated successfully",
                data: existingRating,
            });
        }

        const newRating = await Rating.create({
            user_id,
            store_id,
            rating,
        });

        res.status(201).json({
            success: true,
            data: newRating,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getAllRatings = async (req, res) => {
    try {
        const ratings = await Rating.findAll();
        res.status(200).json({ success: true, data: ratings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const updateRating = async (req, res) => {
    try {
        const rating = await Rating.findByPk(req.params.id);

        if (!rating) {
            return res.status(404).json({
                success: false,
                message: "Rating not found",
            });
        }

        await rating.update({
            rating: req.body.rating,
        });

        res.status(200).json({
            success: true,
            message: "Rating updated successfully",
            data: rating,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getAverageRating = async (req, res) => {
    try {
        const result = await Rating.findOne({
            attributes: [[fn("AVG", col("rating")), "avgRating"]],
            where: { store_id: req.params.storeId },
            raw: true,
        });

        res.status(200).json({
            success: true,
            averageRating: Number(result.avgRating || 0).toFixed(2),
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getUserRatings = async (req, res) => {
    try {
        const ratings = await Rating.findAll({
            where: {
                user_id: req.params.userId,
            },
            include: [
                {
                    model: Store,
                    attributes: ["id", "name"],
                },
            ],
        });

        res.status(200).json({
            success: true,
            data: ratings,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getRatingById = async (req, res) => {
    try {
        const rating = await Rating.findByPk(req.params.id);

        if (!rating) {
            return res.status(404).json({
                success: false,
                message: "Rating not found",
            });
        }

        res.status(200).json({
            success: true,
            data: rating,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteRating = async (req, res) => {
    try {
        const rating = await Rating.findByPk(req.params.id);

        if (!rating) {
            return res.status(404).json({
                success: false,
                message: "Rating not found",
            });
        }

        await rating.destroy();

        res.status(200).json({
            success: true,
            message: "Rating deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    createRating,
    getAllRatings,
    updateRating,
    getAverageRating,
    getUserRatings,
    getRatingById,
    deleteRating,
};
