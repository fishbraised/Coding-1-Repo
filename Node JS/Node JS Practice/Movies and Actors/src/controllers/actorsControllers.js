import express from "express";
import db from "../config/db.js";

export const getAllActors = async (req, res) => {
  try {
    const [result] = await db.query(`SELECT * FROM actor`);
    if (result.length === 0) {
      return res.status(404).json({ error: "Actors Not Found" });
    }

    res
      .status(200)
      .json({ result: result, message: "Actors Retreived Successfully" });
    console.log("Result: ", result);
  } catch (err) {
    res.status(500).json({ error: "Database Error" });
    console.error("Error: ", err);

    //     res
    //       .status(200)
    //       .json({ result: result, message: "Film Deleted Successfully" });
    //     console.log("Result: ", result);
    //   } catch (err) {
    //     res.status(500).json({ error: "Database Error" });
    //     console.error("Error: ", err);
  }
};

export const getActorFilms = async (req, res) => {
  try {
    const { actorId } = req.params;

    const [result] = await db.query(
      `
        SELECT actor_id, title
        FROM film
        JOIN film_actor
        USING(film_id)
        WHERE actor_id = ?
      `,
      [actorId],
    );
    if (result.length === 0) {
      return res.status(404).json({ error: "Actors Not Found" });
    }

    res.json({ result: result, message: "Actor Films Retreived Successfully" });
    console.log("Result: ", result);
  } catch (err) {
    res.status(500).json({ error: "Database Error" });
    console.error("Error: ", err);
  }
};

export const getActorFilmCount = async (req, res) => {
  try {
    const [result] = await db.query(
      `
        SELECT a.actor_id, CONCAT(first_name, " ", last_name) AS actor_name, COUNT(fa.film_id) AS total_films
        FROM actor a
        LEFT JOIN film_actor fa
        ON a.actor_id = fa.actor_id
        GROUP BY a.actor_id;
      `,
    );
    if (result.length === 0) {
      return res.status(404).json({ error: "Actors Not Found" });
    }

    res.json({
      result: result,
      message: "Actor Film Count Retreived Successfully",
    });
    console.log("Result: ", result);
  } catch (err) {
    res.status(500).json({ error: "Database Error" });
    console.error("Error: ", err);
  }
};
