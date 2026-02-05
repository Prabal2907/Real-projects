const express = require('express');
const app = express();
const path = require('path');
const cookieparser = require('cookie-parser');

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

app.get("/",(req,res)=>{
    res.send("hey how are you guyss???");
});

app.listen(9000);