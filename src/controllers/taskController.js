import { createTaskService, getTaskService, patchTaskService } from "../services/taskService.js"

export const createTask = async (req, res, next) => {
    try {
        const {dataJwt} = req.user
        const {title, text} = req.body
        const response = await createTaskService(dataJwt, title, text)
        res.status(201).json(response)
    } catch (error) {
        next(error)
    }
}

export const getTask = async (req, res, next) => {
    try {
        const {dataJwt} = req.user
        const response = await getTaskService(dataJwt)
        res.status(200).json(response)
    } catch (error) {
        next(error)
    }
}

export const patchTask = async (req, res, next) => {
    try {
        const title = req.body.title
        const text = req.body.text
        const taskId = req.params.taskId
        const response = await patchTaskService(title, text, taskId)
        res.status(200).json(response)
    } catch (error) {
        next(error)
    }
}