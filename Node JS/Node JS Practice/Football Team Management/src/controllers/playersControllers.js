import express from "express";
import db from "../config/db.js";

export const getAllPlayers = async (req, res) => {
  try {
    const [players] = await db.execute(`SELECT * FROM football_team`);

    console.log("players: ", players);
    res.json(players);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "getAllPlayers failed." });
  }
};

export const createPlayer = async (req, res) => {
  try {
    const { player_name, jersey_number, position } = req.body;
    console.log("player_name: ", player_name);
    console.log("jersey_number: ", jersey_number);
    console.log("position: ", position);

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

    res.json({ message: `player created with: ${result.insertId}` });
    console.log("result: ", result);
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

    // if (player.length) {
    // }

    console.log("player: ", player);
    res.json(player);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "getPlayerById failed." });
  }
};
