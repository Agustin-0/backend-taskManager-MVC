import express from 'express';
import { createTask, getTask, patchTask } from '../controllers/taskController.js';
import { validateCreateTask } from '../middlewares/validateCreateTask.js';

export const taskRouter = express.Router()

taskRouter.post("/" ,validateCreateTask ,createTask)
taskRouter.get("/", getTask)
taskRouter.patch("/:taskId" ,patchTask)
// taskRouter.delete("/", deleteTask) 
// taskRouter.put("/", putTask) //reemplaza totalmente