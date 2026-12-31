const validateRegister = require("../validators/authValidator");
const {registerUser} = require("../services/authService");
 const register = async(req,res) =>{
    validateRegister(req.body);
    const {user,token} = await registerUser(req.body);
    res.status(201).json({
        status:"success",
        data:{user,token},
    })
 }
 module.exports ={register};