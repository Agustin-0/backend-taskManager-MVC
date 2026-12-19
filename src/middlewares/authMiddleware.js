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
    try {
        let dataJwt = jwt.verify(token, SECRET_JWT)// verificamos que el token sea el que firmamos
        req.user = {dataJwt} //aca metimos el id de usurio que venia en el jwt en el req, para poder relacionar la tarea con el id
        next()
    } catch (error) {
        next(error)
    }
}