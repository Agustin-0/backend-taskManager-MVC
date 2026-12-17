import { SECRET_JWT } from "../../config.js"
import jwt from 'jsonwebtoken'

export const authHandle = (req, res, next) => {
    //La identidad sale del JWT ya verificado en el middleware
    const token = req.cookies.access_token
    if(!token){
        const error = new Error('Acess not authorized');
        error.statusCode = 401;
        return next(error)
    }
    const {title, text} = req.body
    if(!title.trim()){
        const error = new Error('You must enter at least one character in the title to create a task.');
        error.statusCode = 400;
        return next(error)
    }
    try {
        let data = jwt.verify(token, SECRET_JWT)// verificamos que el token sea el que firmamos
        req.user = {...data, title, text} //aca metimos el id de usurio que venia en el jwt en el req, para poder relacionar la tarea con el id
        console.log(req.user)
        next()
    } catch (error) {
        next(error)
    }
}