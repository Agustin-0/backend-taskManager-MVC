export const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Error interno del servidor';
    
    res.status(statusCode).json({message: message});
}

/*
Un middleware para manejar los errores, ya sea que de disparen desde los servicios, o se atrapen
en los controlles, terminan aca y se arman las respuestas a esos errores.
Faltaria manejar el E11000 de mongoose, tengo entendido que es importante, pero todavia nolo hice.
*/