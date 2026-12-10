import express from "express";
import { renderHome, about } from "./home.controller.js";

const homeRouter = express.Router();

// Enrutamos
// GET '/'
// GET '/home'
// GET '/index
homeRouter.get(['/', '/home', '/index'], renderHome);

// GET '/about' - Muestra la página de información
homeRouter.get("/about", about);

export default homeRouter;