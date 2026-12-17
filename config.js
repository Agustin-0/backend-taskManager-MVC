import { config } from 'dotenv';
config()

export const PORT = process.env.PORT 
export const MONGODB_URI = process.env.MONGODB_URI 
export const DB = process.env.DB 
export const MONGODB_URI_LOCAL = process.env.MONGODB_URI_LOCAL
export const SALT_ROUNDS = Number(process.env.SALT_ROUNDS)
export const SECRET_JWT = process.env.SECRET_JWT

/*
Esta es la configuracion de las .env, aqui exportamos las variables de entorno para el proyecto.
Es bueno recordar que un archivo .env no tipo tipos, ni objetos, arrays o numeros,
todo lo que escribas alli va a ser exportado desde aca como string, por ello se combierte con
Number() a SALT_ROUNDS.  
*/