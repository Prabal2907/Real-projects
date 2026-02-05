const mongoose = require('mongoose');
const { ref } = require('node:process');

const todoschema = mongoose.Schema({

    title:{
        type:String,
        required:true,
    },
    details:{
        type:String,
        required:true
    },
    user:mongoose.Schema.ObjectId.type,
    ref:"user",
    required:true
},
{
    timestamps:true
});

module.exports = mongoose.model("todolist","todoschema");