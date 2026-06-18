const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define("Users", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate:{
      len:[6,60]
    }
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull:false,
    validate:{
      isEmail:true
    }
  },
  address: {
    type: DataTypes.STRING(400)
  },
  password:{
    type:DataTypes.STRING,
    allowNull:false
  },
  role: {
    type: DataTypes.STRING,
    allowNull:false
  }
});

module.exports = User;