const express=require("express");

const router=express.Router();

const auth=require("../middleware/auth");

const Notification=require("../models/Notification");


// Get Notifications
router.get("/",auth,async(req,res)=>{

try{

const notifications=await Notification.find({

receiver:req.user.id

})

.populate("sender","username fullName avatar")

.populate("post")

.sort({createdAt:-1});

res.json(notifications);

}

catch(err){

res.status(500).json({

message:err.message

});

}

});


// Mark Read
router.put("/:id",auth,async(req,res)=>{

try{

const notification=await Notification.findById(req.params.id);

notification.isRead=true;

await notification.save();

res.json(notification);

}

catch(err){

res.status(500).json({

message:err.message

});

}

});


// Delete Notification
router.delete("/:id",auth,async(req,res)=>{

try{

await Notification.findByIdAndDelete(req.params.id);

res.json({

message:"Notification deleted"

});

}

catch(err){

res.status(500).json({

message:err.message

});

}

});

module.exports=router;