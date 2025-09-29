const mongoose = require("mongoose");

const connectDB = async ()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/",{dbName:"practice1"});
        console.log("conected to db");
    } catch(err){
        console.log(err)
    }

};

module.exports = connectDB