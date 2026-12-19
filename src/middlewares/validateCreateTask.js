
export const validateCreateTask = (req, res, next) => {
    const {title, text} = req.body
    if(!title.trim()){
        const error = new Error('You must enter at least one character in the title to create a task.');
        error.statusCode = 400;
        return next(error)
    }
    try {
        req.body = {...req.body, title, text}// se supone que el req.user ya tiene el id de usuario, usamos el req.body para no mezclarlos
        next()
    } catch (error) {
        next(error)
    }
}