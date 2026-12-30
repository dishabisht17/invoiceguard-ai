const AppError = require("../utils/AppError");
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const validateRegister =(body)=>{
    const {name,email,password} = body || {};
    if(typeof name!=="string" || typeof email!=="string" || typeof password !=="string"){
        throw new AppError("Name, email and password must be text",400);

    }
    if(name.trim().Length===0){
        throw new AppError("Name is required",400);
    }
    if(name.trim().Length>50){
        throw new AppError("Name must be 50 characters or fewer",400);
    }

    if(!EMAIL_REGEX.test(email.trim())){
        throw new AppError("Please enter a valid email address",400);
    }
    if(password.length<8){
        throw new AppError("Password must be atleast 8 characters",400);
    }
};
module.exports = validateRegister;