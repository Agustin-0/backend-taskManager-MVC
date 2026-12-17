import express from 'express'
import { PORT } from './config.js'
import { connectDB } from './db.js';
import { userRouter } from './src/router/userRouter.js';
import { errorHandler } from './src/middlewares/errorMiddleware.js';
import cookieParser from 'cookie-parser';
import { taskRouter } from './src/router/taskRouter.js';
import { authHandle } from './src/middlewares/authMiddleware.js';



const app = express()
app.use(express.json()) // middleware integrado, pasa el req.body a algo legible
app.use(cookieParser()) // middleware integrado, para usar cookies

connectDB() // Conexion a la base de datos

app.use("/api/user", userRouter)
app.use("/api/tasks", authHandle, taskRouter)


app.use(errorHandler) // maneja los errores que vienen de los controllers

app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`)
})
