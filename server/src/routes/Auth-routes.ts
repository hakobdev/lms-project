import { Router } from "express";
import AuthController from "../controller/Auth-controller";

const AuthRouter = Router();

AuthRouter.post("/sign-in", AuthController.signIn);
AuthRouter.post("/sign-up", AuthController.signUp);

export default AuthRouter;
