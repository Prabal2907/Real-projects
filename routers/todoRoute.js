const express = require('express');
const router = express.Router();
const todo = require('../models/todoschema');
const authmiddleware = require('../middlewares/authmiddlewares');
router.post("/create",authmiddleware, async(req,res)=>{
    try{
        console.log("req body =>", req.body);
        let {todos} = req.body;
        const newTodo = await todo.create({
            todos,
            user:req.user._id
        });
        res.status(201).json(newTodo);
    }catch(err){
        console.log("ERROR =><-_(-_-)_->", err);
        res.status(503).send("Something went wrong");
    }
});
router.get("/",authmiddleware,async (req,res)=>{
    const todos = await todo.find({user:req.user._id});
    res.json(todos);
});
module.exports = router;

// creating backend ka delete route

router.delete("/delete/:id",async(req,res)=>{
    try {
        console.log("backend route hit hogya");
        const {id} = req.params;
        await todo.findByIdAndDelete(id);
        res.json({message : "todo deleted successfully!!"});
    } catch (err) {
        console.log(err);
    }
})