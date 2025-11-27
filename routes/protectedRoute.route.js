import { Router } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import autenticaJWT from "../middleware/JWT-autentication.js";

const protectedRoute = Router();
dotenv.config();

const SECRET_KEY = process.env.SECRET_KEY;

protectedRoute.get("/", autenticaJWT, (req, res) => {
  res.status(201).json({ mensagem: "Bem-vindo á rota autenticada!" });
});

export default protectedRoute;
