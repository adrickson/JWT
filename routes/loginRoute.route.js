import { Router } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

const loginRoute = Router();
dotenv.config();

const SECRET_KEY = process.env.SECRET_KEY;

const users = [
  {
    id: 1,
    username: "Adrickson",
    password: "senhaMaisDificilDeTodas123",
    role: "admin",
  },
  {
    id: 2,
    username: "Felipe",
    password: "senhaDificil2",
    role: "user",
  },
];

loginRoute.post("/", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (user) => user.username === username && user.password === password
  );

  if (user) {
    const payload = { id: user.id, username: user.username, role: user.role };

    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: "1h" });

    return res.status(201).json({ token });
  } else {
    return res
      .status(401)
      .json({ mensagemErro: "Usuário ou Senha Inválidos!" });
  }
});

export default loginRoute;
