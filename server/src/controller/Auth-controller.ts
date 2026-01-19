import { NextFunction, Request, Response } from "express";
import AuthService from "../services/Auth-service";

const AuthController = {
  //SIGN IN
  signIn: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userData = req.body;
      const result = await AuthService.signIn(userData);
      res.json(result);
    } catch (err: any) {
      next(err);
    }
  },

  //SIGN UP
  signUp: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userData = req.body;
      const result = await AuthService.signUp(userData);
      res.json(result);
    } catch (err: any) {
      next(err);
    }
  },
};

export default AuthController;
