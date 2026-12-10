import express from "express";

// Importando los controladores de usuarios
import { getUsers, login, logout, register } from "./users.controller.js";

// Importando el Router de express para 
// poder establecer las rutas
const usersRouter = express.Router();

// Definiendo las rutas para los usuarios

// GET '/user/login' - Ruta para el login de usuarios
usersRouter.get("/login", login);

// GET '/user/logout' - Ruta para el logout de usuarios
usersRouter.get("/logout", logout);

// GET '/user/register' - Ruta para el registro de usuarios
usersRouter.get("/register", register);

// GET '/user' - Ruta para obtener todos los usuarios
usersRouter.get("/", getUsers);

// Exportando el router de usuarios
export default usersRouter;