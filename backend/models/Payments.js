const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
    paymentId:{
        type:String,
    },
    orderid:{
        type:String,
        required: true

    },
    amount:{
        type:Number,
        required:true
    },
     status:{
        type:String,
        require:true
    },
      currency:{
        type:String,
        required:true,
    },
    receipt:{
        type:String,
       require:true
    },
    notes:{

    }},{timestamps:true}
    

)
module.exports = mongoose.model("Payment",paymentSchema);