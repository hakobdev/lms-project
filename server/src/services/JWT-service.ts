import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../constants/constants";

export const generateToken = (payload: { id: string; email: string }) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, JWT_SECRET);
};
