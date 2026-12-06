const postmodel=require("../model/post.model");
const genratecaption=require('../service/ai.service')



async function createPostController(req,res){
  const  File= req.file;
  console.log("file received:",File);
 
 const base64image=new Buffer.from(File.buffer).toString("base64");
const caption=await genratecaption (base64image);
console.log("caption generated:",caption);
}

module.exports={
    createPostController
}
