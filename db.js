// Mongoose es nuestro ODM
// object document mapping
import mongoose from 'mongoose'
import { MONGODB_URI_LOCAL, DB } from './config.js'

// Crear la conexion a la base de datos

export const connectDB = async () => {
    try {
        // Nos conectamos a la URI de mongoDB
        // Localhost -> 127.0.0.1
        // MONGODB_URI -> mongodb://localhost:port y la database_name es DB
        const database = await mongoose.connect(`${MONGODB_URI_LOCAL}/${DB}`)
        console.log("Database connected: ", database.connections[0].name) // aca mostras el nombre de la DB a la que conectaste **sacar para producion**
    } catch (error) {
        console.error("Error connecting to database", error)
        process.exit(1)// si falla matamos el proceso inmediatamente
    }
}