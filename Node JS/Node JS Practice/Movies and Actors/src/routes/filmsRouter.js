import express from "express";
import {
  getAllFilms,
  createFilm,
  getFilmById,
  updateFilm,
  // deleteFilm,
  getActorsByFilm,
} from "../controllers/filmsControllers.js";

const filmsRouter = express.Router();

filmsRouter.get("/", getAllFilms);
filmsRouter.post("/", createFilm);
filmsRouter.get("/:id", getFilmById);
filmsRouter.put("/:id", updateFilm);
// filmsRouter.delete("/:id", deleteFilm);
filmsRouter.get("/:filmId/actors", getActorsByFilm);

export default filmsRouter;
