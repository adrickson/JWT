import { Router } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import autenticaJWT from "../middleware/JWT-autentication.js";

const adminRoute = Router();
dotenv.config();

const SECRET_KEY = process.env.SECRET_KEY;

adminRoute.get("/", autenticaJWT, (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ mensagemErro: "Acesso negado" });
  }

  res.status(200).json({ mensagem: "Bem-vindo à area administrativa!" });
});

export default adminRoute;
