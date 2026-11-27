import express from "express";
import db from "../config/db.js";

export const getAllPlayers = async (req, res) => {
  try {
    const [players] = await db.execute(`SELECT * FROM football_team`);

    console.log("players: ", players);
    res.json({ message: `no. of players gotten: ${players.length}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "getAllPlayers failed." });
  }
};

export const createPlayer = async (req, res) => {
  try {
    const { player_name, jersey_number, position } = req.body;
    const [result] = await db.execute(
      `
        INSERT INTO football_team (
          player_name,
          jersey_number,
          position
        )
        VALUES (?, ?, ?)
      `,
      [player_name, jersey_number, position],
    );

    console.log("result: ", result);
    res.json({ message: `player created with: ${result.insertId}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "createPlayer failed." });
  }
};

export const getPlayerById = async (req, res) => {
  try {
    const { playerId } = req.params;
    const [player] = await db.execute(
      `SELECT * FROM football_team WHERE player_id = ?`,
      [playerId],
    );
    if (player.length === 0) {
      return res.status(404).json({ error: "player not found" });
    }

    console.log("player: ", player);
    res.json({ message: `player found with: ${player[0].player_id}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "getPlayerById failed." });
  }
};

export const updatePlayer = async (req, res) => {
  try {
    const { playerId } = req.params;
    const { player_name, jersey_number, position } = req.body;
    const [result] = await db.execute(
      `
        UPDATE football_team
        SET player_name = ?, jersey_number = ?, position = ?
        WHERE player_id = ?
      `,
      [player_name, jersey_number, position, playerId],
    );

    if (result.changedRows === 0) {
      const [players] = await db.execute(
        `
          SELECT * FROM football_team
          WHERE player_id = ?
        `,
        [playerId],
      );

      if (players.length === 0) {
        return res.status(404).json({ error: "player not found" });
      } else {
        return res
          .status(404)
          .json({ error: "player is identical as original data" });
      }
    }

    console.log("result: ", result);
    res.json({ message: `player updated with: ${playerId}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "updatePlayer failed." });
  }
};

export const deletePlayer = async (req, res) => {
  try {
    const { playerId } = req.params;
    const [result] = await db.execute(
      `
        DELETE FROM football_team
        WHERE player_id = ?
      `,
      [playerId],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "player not found" });
    }

    console.log("result: ", result);
    res.json({ message: `player deleted with: ${playerId}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "deletePlayer failed." });
  }
};
