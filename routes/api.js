import express from "express";
const router = express.Router();

import * as TaskController from "../app/controller/TaskController.js";
import * as UserController from "../app/controller/UserController.js";
import AuthMiddelware from "../app/middlewares/AuthMiddleware.js";


// User [Before Login]

router.post("/Registration",UserController.Registration);
router.post ("/Login",UserController.Login);
router.get("/EmailVerify",UserController.EmailVerify);
router.get("/CodeVerify",UserController.ResetPassword);
router.post("/ResetPassword",UserController.ResetPassword);

// User [After Login]

router.get("/ProfileDetails",AuthMiddelware, UserController.ProfileDetails);
router.post("/ProfileUpdate",AuthMiddelware,UserController.ProfileUpdate);


// Task [After Login]

router.post("/CreateTask",AuthMiddelware,TaskController.CreateTask);
router.post("/UpdateTask/:id/:status",AuthMiddelware,TaskController.UpdateTask);
router.get("/TaskListByStatus/:status",AuthMiddelware,TaskController.TaskListByStatus);
router.get("/DeleteTask/:id",AuthMiddelware,TaskController.DeleteTask);
router.get("/CountTask",AuthMiddelware,TaskController.CountTask);

export default router;