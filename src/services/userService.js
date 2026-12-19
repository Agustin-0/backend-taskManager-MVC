import User from '../model/userModel.js'
import  bcrypt  from  "bcrypt" 
//Empezamos a crear el JWT
import jwt from 'jsonwebtoken'
import { SECRET_JWT } from '../../config.js';


export const createUserService = async (dataUser) => {
    const normalizedEmail = dataUser.email.trim().toLowerCase();
    if(!dataUser.username.trim().toLowerCase()){
        const err = new Error('A username is required');
        err.statusCode = 400;
        throw err;
    }
    if(!normalizedEmail || !dataUser.password){
        const err = new Error('Both a password and a email are required to create a user');
        err.statusCode = 400;
        throw err;
    }
    const userExist = await User.findOne({ email: normalizedEmail });
    if(userExist){
        const err = new Error('The user already exists');
        err.statusCode = 409;
        throw err;
    }
    const userCreate = await User.create(dataUser) // para mañana no pases dataUser entero a create. Armá { username, email: normalizedEmail, password } explícito.
    return { message: "User created successfully" }
}

export const loginUserService = async(email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const userExist = await User.findOne({email: normalizedEmail});
    if(!userExist){
        const err = new Error('Invalid credentials');
        err.statusCode = 401;
        throw err;
    }
    const validate = await bcrypt.compare(password, userExist.password);
    if(userExist && validate){
        const {password: _ , _id, username} = userExist.toObject()// lo pasamos a obj porque mongoose no te devulve un obj te da un documento mongoose
        const token = jwt.sign({_id, username}, SECRET_JWT,{expiresIn: '1h'});
        return({message: "User successfully logged in ", _id, username, token})
    }

    const err = new Error('Invalid credentials');
    err.statusCode = 401;
    throw err;
}

/*
3. Dos detalles finos de seguridad y datos
No mandés todo req.body directo a User.create(dataUser) sin filtrar: si un usuario manda en el JSON
 un campo extra que no esperabas (por ejemplo role: "admin" si más adelante agregás roles), pasar dataUser
  entero puede colar datos no deseados. Es más seguro armar explícitamente el objeto con los campos permitidos
   ({ username, email: normalizedEmail, password }).

Largo del email (maxlength: 30): 30 caracteres puede quedarse corto para algunos correos reales
 (por ejemplo nombre.apellido.trabajo@empresa.com.ar). Subirlo a algo como 100 o 254 suele ser más realista
  sin perder el freno contra strings absurdos.
*/