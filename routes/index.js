import { Router } from "express";
import loginRoute from "./loginRoute.route.js";

const route = Router();

route.use("/login", loginRoute);

export default route;
