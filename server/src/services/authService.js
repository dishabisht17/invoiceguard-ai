const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");

const signToken = (userId) =>{
    return jwt.sign({id:userId},process.env.JWT_SECRET,{
        expiresIn:process.env.JWT_EXPIRES_IN || "7d",
    });
};
const registerUser =  async({name,email,password}) =>{
    const normalizedEmail = email.trim().toLowerCase();
    const existing = await User.findOne({email:normalizedEmail});
    if(existing){
        throw new AppError("Email alread exists",409);

    }
    const passwordHash = await bcrypt.hash(password,10);

    let  user;
    try{
        user = await User.create({
            name:name.trim(),
            email:normalizedEmail,
            passwordHash,

        })

    }catch(error){
        if(error.code===11000){
            throw new AppError("Email already exists", 409);
        }
        throw error ;
    }
const token = signToken(user._id);
return {
    user:{
        id:user._id,
        name:user.name,
        email:user.email,
    },
    token,
}
}
module.exports ={registerUser};