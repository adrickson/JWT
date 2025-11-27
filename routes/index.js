import { Router } from "express";
import loginRoute from "./loginRoute.route.js";
import protectedRoute from "./protectedRoute.route.js";
import adminRoute from "./adminRoute.route.js";

const route = Router();

route.use("/login", loginRoute);
route.use("/protected", protectedRoute);
route.use("/admin", adminRoute);

export default route;
