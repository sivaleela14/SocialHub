const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const Community = require("../models/Community");


// Create Community
router.post("/",auth,async(req,res)=>{

try{

const community=new Community({

name:req.body.name,

description:req.body.description,

image:req.body.image,

createdBy:req.user.id,

members:[req.user.id]

});

await community.save();

res.status(201).json(community);

}

catch(err){

res.status(500).json({message:err.message});

}

});


// Get All Communities
router.get("/",async(req,res)=>{

try{

const communities=await Community.find()

.populate("createdBy","username fullName avatar")

.populate("members","username");

res.json(communities);

}

catch(err){

res.status(500).json({message:err.message});

}

});


// Join Community
router.put("/join/:id",auth,async(req,res)=>{

try{

const community=await Community.findById(req.params.id);

if(!community){

return res.status(404).json({message:"Community not found"});

}

if(!community.members.includes(req.user.id)){

community.members.push(req.user.id);

await community.save();

}

res.json({

message:"Joined Community",

community

});

}

catch(err){

res.status(500).json({message:err.message});

}

});


// Leave Community
router.put("/leave/:id",auth,async(req,res)=>{

try{

const community=await Community.findById(req.params.id);

community.members=community.members.filter(

member=>member.toString()!==req.user.id

);

await community.save();

res.json({

message:"Left Community",

community

});

}

catch(err){

res.status(500).json({message:err.message});

}

});

module.exports=router;