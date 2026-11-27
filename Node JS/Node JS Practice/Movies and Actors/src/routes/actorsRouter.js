import express from "express";
import {
  getAllActors,
  getActorFilms,
  getActorFilmCount,
} from "../controllers/actorsControllers.js";

const actorsRouter = express.Router();

actorsRouter.get("/", getAllActors);
actorsRouter.get("/:actorId/films", getActorFilms);
actorsRouter.get("/film-count", getActorFilmCount);

export default actorsRouter;

// use for actors router:
// SELECT a.actor_id, CONCAT(first_name, " ", last_name) AS actor_name, COUNT(fa.film_id) AS total_films
// FROM actor a
// LEFT JOIN film_actor fa
// ON a.actor_id = fa.actor_id
// GROUP BY a.actor_id;
