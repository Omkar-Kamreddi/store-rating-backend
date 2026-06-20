const Store = require("../models/Store");
const { Op } = require("sequelize");
const User = require("../models/User");
const Rating = require("../models/Rating");

const createStore = async (req, res) => {
    try {
        const store = await Store.create(req.body);

        res.status(201).json({
            success: true,
            data: store,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getStoreById = async (req, res) => {
    try {
        const store = await Store.findByPk(req.params.id, {
            include: [
                {
                    model: User,
                    attributes: ["id", "name", "email"],
                },
                {
                    model: Rating,
                },
            ],
        });

        if (!store) {
            return res.status(404).json({
                success: false,
                message: "Store not found",
            });
        }

        const totalRatings = store.Ratings.length;

        const averageRating =
            totalRatings > 0
                ? (
                      store.Ratings.reduce(
                          (sum, rating) => sum + rating.rating,
                          0,
                      ) / totalRatings
                  ).toFixed(2)
                : 0;

        res.status(200).json({
            success: true,
            data: {
                id: store.id,
                name: store.name,
                email: store.email,
                address: store.address,
                owner: store.owner,
                averageRating,
                totalRatings,
                createdAt: store.createdAt,
                updatedAt: store.updatedAt,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const updateStore = async (req, res) => {
    try {
        const store = await Store.findByPk(req.params.id);

        if (!store) {
            return res.status(404).json({
                success: false,
                message: "Store not found",
            });
        }

        await store.update(req.body);

        res.status(200).json({
            success: true,
            data: store,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteStore = async (req, res) => {
    try {
        const store = await Store.findByPk(req.params.id);

        if (!store) {
            return res.status(404).json({
                success: false,
                message: "Store not found",
            });
        }

        await store.destroy();

        res.status(200).json({
            success: true,
            message: "Store deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getAllStores = async (req, res) => {
    try {
        const { name, address, sortBy = "name", order = "ASC" } = req.query;

        const whereClause = {};

        if (name) {
            whereClause.name = {
                [Op.iLike]: `%${name}%`,
            };
        }

        if (address) {
            whereClause.address = {
                [Op.iLike]: `%${address}%`,
            };
        }

        const stores = await Store.findAll({
            where: whereClause,
            order: [[sortBy, order]],
        });

        res.status(200).json({
            success: true,
            data: stores,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    createStore,
    getAllStores,
    getStoreById,
    updateStore,
    deleteStore,
};
