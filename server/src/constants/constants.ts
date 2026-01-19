import dotenv from "dotenv";

dotenv.config();

//SERVER CONNECTION
export const PORT = process.env.PORT!;
export const HOST = process.env.HOST!;

//FRONT CONNECTION
export const FRONT_URL = process.env.FRONT_URL;

//MONGO DB CONNECTION
export const DB_URL = process.env.DB_URL!;

//JWT SERET KEY
export const JWT_SECRET = process.env.JWT_SECRET!;
