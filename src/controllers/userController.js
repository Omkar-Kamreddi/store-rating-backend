const User = require("../models/User");
const {Op} = require("sequelize");
const bcrypt = require("bcryptjs");

const createUser = async (req,res)=>{
    try{
        const hashedPassword = await bcrypt.hash(req.body.password,10);
        req.body.password = hashedPassword;

        const user = await User.create(req.body);

        res.status(201).json({
            success:true,
            data:user
        });

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
}

const getAllUsers = async (req,res)=>{
    try{

        const {name,email,role,sortBy = "name", order = "ASC"} = req.query;

        const whereClause = {};

        if(name){
            whereClause.name = {[Op.iLike]:`%${name}%`};
        }

        if(email){
            whereClause.email = {[Op.iLike]:`%${email}%`};
        }
        
        if(role){
            whereClause.role = role;
        }

        const users = await User.findAll({
            where:whereClause,
            order:[[sortBy,order]],
            attributes:{
                exclude:["password"]
            }
        });


        res.status(200).json({
            success:true,
            data:users
        });

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
}

const getUserById = async (req,res)=>{
    try{
        const user = await User.findByPk(req.params.id);

        if(!user){
            return res.status(404).json({
                message:"User not found!"
            });
        }

        res.json(user);

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
}

const updatePassword = async (req,res)=>{

    const user = await User.findByPk(req.params.id);

    if(!user){
        return res.status(404).json({
            message:"User not found!"
        });

    }

    await user.update({password:req.body.password});

    res.json({
        success:true,
        message:"Password updated"
    });
}

module.exports = { createUser, getAllUsers, getUserById, updatePassword };