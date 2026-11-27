import express from "express";
import {
  getAllPlayers,
  createPlayer,
  getPlayerById,
  updatePlayer,
  deletePlayer,
} from "../controllers/playersControllers.js";

const playersRouter = express.Router();

playersRouter.get("/", getAllPlayers);
playersRouter.post("/", createPlayer);
playersRouter.get("/:playerId", getPlayerById);
playersRouter.put("/:playerId", updatePlayer);
playersRouter.delete("/:playerId", deletePlayer);

export default playersRouter;
