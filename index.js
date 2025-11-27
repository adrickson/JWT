import express from "express";
import route from "./routes/index.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/", route);

app.listen(PORT, () => {
  console.log("Server rodando na porta:", PORT);
});
