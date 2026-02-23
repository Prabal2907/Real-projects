const express = require('express');
const app = express();
const path = require('path');
const cookieparser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const connectDB = require('./config/db')
const usermodel = require('./models/userschema')
const authmiddleware = require('./middlewares/authmiddlewares');
const todoRoutes = require('./routers/todoRoute');

app.use(express.static(path.join(__dirname,"frontend/public")));
app.set("view engine","ejs");
app.set("views", path.join(__dirname, "frontend/views"));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieparser());

connectDB();

app.get("/signup",(req,res)=>{
    res.render("signup");
});
app.get("/login",(req,res)=>{
    res.render("login");
});
app.post("/signup",async(req,res)=>{
    let {username,password,email} = req.body;
    const userexist = await usermodel.findOne({email:email});
    if(userexist){
        return res.send("user already exist");
    }
    const userexist2 = await usermodel.findOne({username})
    if(userexist2){
        return res.send("username has been taken");
    }
    const hashedpass = await bcrypt.hash(password,10);
    const usercreated = await usermodel.create({
        username,
        password:hashedpass,
        email
    });
    const token = jwt.sign({email:usercreated.email},"prabalkikey");
    res.cookie("token",token);
    res.redirect("/todo"); 
});
app.get("/logout",(req,res)=>{
    res.clearCookie("token");
    res.redirect("/signup");
});
app.post('/login',async(req,res)=>{
    let user = await usermodel.findOne({username:req.body.username});
    if(!user){
        return res.redirect("/signup");
    }
    bcrypt.compare(req.body.password,user.password,(err,ismatch)=>{
        if (err) {
            res.send("something went wrong");            
        }
        if(!ismatch){
            return res.send("invalid password");
        }
            let token = jwt.sign({email:user.email},"prabalkikey");
            res.cookie("token",token,{
                httpOnly: true,
                sameSite: "lax"
            });
            res.redirect("/todo");
    });
})
app.get("/todo",authmiddleware,(req,res)=>{
    res.render("todo");
});
app.use("/todos",todoRoutes);
app.listen(2003);