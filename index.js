const express = require('express');
const app = express();
const path = require('path');
const cookieparser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const usermodel = require("./models/user");

app.set("view engine","ejs");

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(cookieparser());

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/signup_schema");
    console.log("MongoDB connected");
  } catch (err) {
    console.error(err);
  }
};
connectDB();

app.get("/signup",(req,res)=>{
    res.render("signup");
});

app.post("/signup",(req,res)=>{

    let{username,password,email} = req.body;

    bcrypt.genSalt(10,(err,salt)=>{
        bcrypt.hash(password,salt,async(err,hash)=>{
            
            let createduser = await usermodel.create({
                username,
                password:hash,
                email
            });
        })
    })

    const token = jwt.sign({email},"prabalkikey");
    res.cookie("token",token);

})

app.listen(9000);