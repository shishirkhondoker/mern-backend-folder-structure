import UserModel from "../model/UserModel.js";
import {TokenEncode} from "../utility/TokenUtility.js";

export const Registration = async (req,res)=>{

    try{
        
        let reqBody = req.body;
       let result = await UserModel.create(reqBody);

        res.status(200).json({status:"success",message:"User Registration success",result});
    }catch(err){
         res.status(200).json({status:"error",message:"Internal server error",err})
    }
   
}

export const Login = async(req,res)=>{
    try{

        let reqBody = req.body;
        let data = await UserModel.findOne(reqBody);
        if(data ===null){
             res.status(200).json({status:"error",message:"User Not found"}); 
        }
        let token = TokenEncode(data["email"],data["_id"]);

        
        res.status(200).json({status:"success",message:"User Login success",Token:token});
    }catch(err){
        res.status(500).json({status:"error",message:"Interner server error",err});
    }

}

export const ProfileDetails = async(req,res)=>{
    try{
        let user_id = req.headers["user_id"];
        let data = await UserModel.findOne({"_id":user_id});
        
        res.status(200).json({status:"success",message:"User Profile Details",data:data});

    }catch(err){
        res.status(500).json({status:"error",message:"Interner server error",err});
    }
}

export const ProfileUpdate=async(req,res)=>{
    try{
        let reqBody = req.body;
        let user_id = req.headers["user_id"];
       let data=  await UserModel.updateOne({_id:user_id},reqBody);
       console.log(data);
        res.status(200).json({status:"success",message:"user Profile update success",data:data});
    }catch(err){
        res.status(500).json({status:"error",message:"Interner server error",err});
    }
    
}

export const EmailVerify = async(req,res)=>{
    res.status(200).json({status:"success",message:"Email verify success"});
}

export const CodeVerify = async(req,res)=>{
    res.status(200).json({status:"success",message:"Code verify success"});
}

export const ResetPassword = async(req,res)=>{
    res.status(200).json({status:"success",message:"Reset password"});
}