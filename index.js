const express = require('express');
const app = express();
const path = require('path');
const cookieparser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const connectDB = require('./config/db')
const usermodel = require('./models/userschema')
app.set("view engine","ejs");
app.set("views", path.join(__dirname, "frontend/views"));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(cookieparser());

connectDB();


app.get("/signup",(req,res)=>{
    res.render("signup");
});

app.get("/login",(req,res)=>{
    res.render("login");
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
    
    let token = jwt.sign({email},"prabalkikey");
    res.cookie("token",token);
    res.redirect("/login"); 
});

app.get("/logout",(req,res)=>{
    res.redirect("signup");
    res.cookie("");
});

app.get("/todo",(req,res)=>{
    res.render("todo")
})

app.post('/login',async(req,res)=>{

    let user = await usermodel.findOne({username:req.body.username});
    if(!user){
        res.send("something went wrong");
        res.redirect("signup")
    }

    bcrypt.compare(req.body.password,user.password,(err,hash)=>{
        if (err) {
            res.send("something went wrong");            
        }
        else{
            let token = jwt.sign({email:user.email},"prabalkikey");
            res.cookie("token",token);
            res.redirect("todo");
        }
    });

})

app.listen(2001);