import mongoose  from "mongoose";
 const userSchema =new mongoose.Schema({
    name:{type: String,required:true},
    email:{type: String,required:true,unique:true},
    password:{type: String,required:true},
    verifyotp:{type: String,default:''},
    verifyotpexpiredAT:{type: String,default :0},
    isaccountevrified:{type:Boolean,default:false},

 })

 const userModel=mongoose.models.user || mongoose.model('user',userSchema)

 export default userModel;