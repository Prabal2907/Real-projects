const mongoose = require('mongoose');
const { ref } = require('node:process');

const todoschema = mongoose.Schema({

    todos:{
        type:String,
        required:true,
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
    }
},
{
    timestamps:true
});
module.exports = mongoose.model("todo",todoschema);