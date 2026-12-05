const mongoose = require("mongoose");
const postSchema = new mongoose.Schema({
    image:String,
    caption:String,
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users" //here we need tell that we use it from uses databslist
}})