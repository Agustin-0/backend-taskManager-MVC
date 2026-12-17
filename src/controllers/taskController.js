import { createTaskService } from "../services/taskService.js"

export const createTask = async (req, res, next) => {
    try {
        console.log("lleguea a controller", req.user)
        const response = await createTaskService(req.user)
        res.status(201).json(response)
    } catch (error) {
        next(error)
    }
}