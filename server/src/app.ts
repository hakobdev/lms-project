import express from "express";
import AuthRouter from "./routes/Auth-routes";
import cors from "cors";
import { FRONT_URL } from "./constants/constants";
import errorHandler from "./middleware/errorHandler";

const app = express();

// FRONT CONNECTION
app.use(
  cors({
    origin: FRONT_URL,
    credentials: true,
  })
);

//MIDDLEWARES
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//ROUTES
app.use("/api/auth", AuthRouter);

//ERROR HANDLING
app.use(errorHandler);

export default app;
