const mongoose = require("mongoose");

const communitySchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },

    description:{
        type:String,
        default:""
    },

    image:{
        type:String,
        default:"https://via.placeholder.com/300"
    },

    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    members:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    ],

    posts:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Post"
        }
    ]
},
{
    timestamps:true
}
);

module.exports = mongoose.model("Community",communitySchema);