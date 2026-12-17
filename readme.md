## Cosas que faltan
- crear un middleware para pasar al controller lo que queremos, evitando fallos incluso antes de llegar a el controller y al servicio, estuve      investigando y creo que tambeien es necesario validar el tipo de dato que nos llega, por ejemplo con zod o Joi o express-validator 
    1. NoSQL injection: si req.body.email llega como objeto con operador, p.ej.
    `{"email": {"$gt": ""}, "password": {"$gt": ""}}`, tu `User.findOne({ email: {...} })` puede matchear cualquier usuario y saltarse el login. Hay que rechazar claves que empiecen con $ o contengan ..
    2. Mass assignment: User.create(req.body) (userService.js:21) deja colar campos que no querés `(role, _id, etc.)`. Solución: whitelist de campos permitidos.
    3. Tipos: garantizar que email/password sean strings (esto además te resuelve el bug del login con números).
    4. Normalización: `trim()` + `toLowerCase()` del email, igual que ya hacés en el service.

    ### ¿Dónde va?
    En src/middlewares/ (junto a errorMiddleware.js), y se engancha en src/router/userRouter.js:6-7:
    userRouter.post('/', validateCreateUser, createUser)
    userRouter.post('/login', validateLogin, loginUser)
    La idea: el middleware deja req.body limpio y normalizado, así el controller (userController.js) y el service siguen igual sin cambios.

## En el userService.js 
hace esto. oooo hace lo del middleware y despues esto. asi mejor
// para mañana no pases dataUser entero a create. Armá { username, email: normalizedEmail, password } explícito.


## Logramos hacer la primer ruta protegida

Actualmente podes crear usuarios, loguarnos, y crear una tarea con la cookie que nos dan en el login.
habria que ajustar todo, ser puntillosos con la que le pasamos a el service, ya que tiene contacto direcon con la DB.
- Hay que hacer todas las rutas para los endpoits de tasks.
- Hacer los middleware para las ruta de tasks, nose si una general con un swtch para todos los endpoits o un middleware dedicado para cada endpoint.
- Hacer un logout, refres de cookie tambien... y ver que casos se pueden manejar y mejorar en el user.
- Meter CORS en algun momento

actualmente llega hasta ahi con la cookie, la idea seria poder pasar el _id al controoler y el title y el text para guardar una tarea
Nose como lo estructuraremos, quizas en el usuario habria que agregar una fomra de tener tareas, como un array o objeto.... nose.
Creoq ue el profe hizo eso las categorias y los productos.  


## Cosas que queremos hacer

- Implementar morgan y winston, se usan para registrar logs (bitácoras) no se si es el estandar hoy igual.
- Implementar test en school w3 hya una seccion interesnate de ello.