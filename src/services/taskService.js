import Task from "../model/tasksModel.js";

export const createTaskService = async (dataTask) => {
    const {_id, title, text} = dataTask
    const taskCreated = await Task.create({ownerUser: _id, title, text})
    return {message: "Taks created successfully"}
    
}