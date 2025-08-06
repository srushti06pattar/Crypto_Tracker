import mongoose, { mongo } from "mongoose";
const transactionSchema =new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
    coinId:{type:String,required:true},
    symbol:{type:String,required:true},
    name:{type:String,required:true},
    type: { type: String, enum: ["buy", "sell"], required: true },
     amount: { type: Number, required: true }, // quantity bought/sold
  price: { type: Number, required: true }, // price at time of transaction
  date: { type: Date, default: Date.now }
});

 export default mongoose.model("Transaction",transactionSchema);