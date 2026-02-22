import mongoose from "mongoose";
import TaskModel from "../model/TaskModel.js";

export const CreateTask = async(req,res)=>{

     try{
          let reqBody = req.body;
          let user_id = req.headers["user_id"];

          reqBody.user_id =user_id;
          console.log(reqBody);
          let data = await TaskModel.create(reqBody);
          res.status(200).json({status:"success",message:"Create task",data:data});
     }catch(err){
        res.status(500).json({status:"error",message:"Interner server error",err});
    }
     
}

export const UpdateTask = async(req,res)=>{
     try{
          let id = req.params.id;
          let status = req.params.status;
          let user_id = req.headers["user_id"];

          await TaskModel.updateOne({_id:id,user_id},{status});
          res.status(200).json({status:"success",message:"Update task"});  
     }
     catch(err){
        res.status(500).json({status:"error",message:"Interner server error",err});
    }
   
}

export const TaskListByStatus = async(req,res)=>{
     try{
          let status= req.params.status;
          let user_id= req.headers["user_id"];
          let data = await TaskModel.find({user_id:user_id,status:status});
          res.status(200).json({status:"success",message:"TaskListByStatus",data:data});

     }catch(err){
        res.status(500).json({status:"error",message:"Interner server error",err});
    }
     
}

export const DeleteTask = async(req,res)=>{
      try{
          let id = req.params.id;
          let user_id= req.headers["user_id"];
          let data = await TaskModel.deleteOne({user_id:user_id,_id:id});
           res.status(200).json({status:"success",message:"DeleteTask"});

     }catch(err){
        res.status(500).json({status:"error",message:"Interner server error",err});
    }
   
}

export const CountTask = async(req,res)=>{
      try{
          let ObjectId = mongoose.Types.ObjectId;
          let user_id = req.headers["user_id"];
          let user_id_objct = new ObjectId(user_id);

          let data = await TaskModel.aggregate([
               {$match:{user_id:user_id_objct}},
               {$group:{_id:"$status",sum :{$count:{}}}},
          ])

        res.status(200).json({status:"success",message:"Count task"});

     }catch(err){
        res.status(500).json({status:"error",message:"Interner server error",err});
    }
     
}

