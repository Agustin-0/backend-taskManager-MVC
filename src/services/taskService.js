import Task from "../model/tasksModel.js";

export const createTaskService = async (dataJwt, title, text) => {
    const taskCreated = await Task.create({ownerUser: dataJwt, title, text})
    return {message: "Taks created successfully", taskCreated}   
}

export const getTaskService = async (dataJwt) => {
    const foundTask = await Task.find({ownerUser: dataJwt._id})
    return {foundTask}
}

export const patchTaskService = async (title, text, taskId) => {
    // const {dataJwt} = dataUser
    const update = {};
    if (typeof title === "string" && title.trim()) update.title = title.trim();
    if (typeof text  === "string" && text.trim())  update.text  = text.trim();
    if (!Object.keys(update).length) { // nos fijamos si hay algo en title y text
            const err = new Error('Error, nada para actualizar');
        err.statusCode = 400;
        throw err;
    }
    const taskModified = await Task.findByIdAndUpdate(
        taskId,
        update,
        {runValidators: true, returnDocument: 'after'}// como quiero que valide los datos otra vez le pongo esto.
    )
    return {message: "Taks modified successfully", taskModified}
}
 