import express from "express";
import { addNewMovie, getAllMovies } from "../controllers/moviesControllers.js";

export const moviesRouter = express.Router();

const routerMiddleware = (req, res, next) => {
  console.log("Router logger: action logged...");

  next();
};
// moviesRouter.use("/", routerMiddleware);

moviesRouter.get("/", getAllMovies);
moviesRouter.post("/", routerMiddleware, addNewMovie);
