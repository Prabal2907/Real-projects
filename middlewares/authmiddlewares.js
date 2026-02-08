const jwt = require('jsonwebtoken');
const usermodel = require("../models/userschema");


const authmiddleware = async(req,res,next)=>{

    const token = req.cookies.token;
    if(!token){
        return res.redirect("/login");
    }

    const verify = jwt.verify(token,"prabalkikey");

    const user = await usermodel.findOne({email:verify.email});

    if(!user){
        return res.redirect("/login");
    }

    req.user = user;//attaching request to the user
    
    next();
}

module.exports = authmiddleware;