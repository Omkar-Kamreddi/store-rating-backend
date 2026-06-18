const Rating = require("../models/Rating");
const { fn, col } = require("sequelize");

const createRating = async (req, res) => {
    try {

        const { user_id, store_id, rating } = req.body;

        const existingRating = await Rating.findOne({
            where: {
                user_id,
                store_id
            }
        });

        if (existingRating) {
            return res.status(400).json({
                success: false,
                message: "You have already rated this store"
            });
        }

        const newRating = await Rating.create({
            user_id,
            store_id,
            rating
        });

        res.status(201).json({
            success: true,
            data: newRating
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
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
            return res
                .status(404)
                .json({ success: false, message: "Rating not found" });
        }
        await rating.update(req.body);
        res.status(200).json({ success: true, data: rating });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


const getAverageRating = async (req,res)=>{
    try{
        const result = await Rating.findOne({
            attributes:[[fn("AVG",col("rating")),"avgRating"]],
            where:{store_id:req.params.storeId},
            raw:true
        });

        res.status(200).json({
            success: true,
            averageRating: Number(result.avgRating || 0).toFixed(2)
        });

    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}


module.exports = { createRating, getAllRatings, updateRating,getAverageRating };
