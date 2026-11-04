import express from "express";
import {
  getAllPlayers,
  createPlayer,
  getPlayerById,
} from "../controllers/playersControllers.js";

const playersRouter = express.Router();

playersRouter.get("/", getAllPlayers);
playersRouter.post("/", createPlayer);
playersRouter.get("/:playerId", getPlayerById);

export default playersRouter;
