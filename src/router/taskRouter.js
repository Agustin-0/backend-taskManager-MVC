import express from 'express';
import { createTask } from '../controllers/taskController.js';

export const taskRouter = express.Router()

taskRouter.post("/" ,createTask)
// taskRouter.get("/", getTask)
// taskRouter.put("/", putTask) //reemplaza totalmente
// taskRouter.patch("/", patchTask) //aplica modificaciones parciales
// taskRouter.delete("/", deleteTask) 