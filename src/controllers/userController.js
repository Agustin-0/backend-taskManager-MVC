import { createUserService, loginUserService } from "../services/userService.js"

export const createUser = async (req, res, next) => {
    try {
        const data = await createUserService(req.body)
        res.status(201).json(data)
    } catch (error) {
        next(error)
    }
}

export const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const { _id, username, token } = await loginUserService(email, password); // espera el userpublico y el token generado
        res.cookie('access_token', token, {
        httpOnly: true,    // Protege contra XSS
        secure: process.env.NODE_ENV === 'production', // Solo HTTPS en producción
        sameSite: 'strict', // Protege contra CSRF
        maxAge: 1000 * 60 * 60 // 1 hora en milisegundos
    });
    res.status(200).json({ message: "User successfully logged in",_id, username, }); 
    } catch (error) {
        next(error)
    }
}

/*Un controlador gestiona las respuestas res.cookie y res.status, es su trabajo mandar la cookie. No es trabajo del service*/