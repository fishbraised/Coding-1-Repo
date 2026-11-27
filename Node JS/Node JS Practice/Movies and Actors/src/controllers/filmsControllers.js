import express from "express";
import db from "../config/db.js";

export const getAllFilms = async (req, res) => {
  try {
    const [result] = await db.query(`SELECT * FROM film`);
    if (result.length === 0) {
      return res.status(404).json({ error: "Films Not Found" });
    }

    res
      .status(200)
      .json({ result: result, message: "Films Retrieved Successfully" });
  } catch (err) {
    res.status(500).json({ error: "Database Error" });
    console.error("Error: ", err);
  }
};

export const createFilm = async (req, res) => {
  try {
    const {
      title,
      description,
      releaseYear,
      languageId,
      originalLanguageId,
      rentalDuration,
      rentalRate,
      length,
      replacementCost,
      rating,
      specialFeatures,
      lastUpdate,
    } = req.body;
    const specialFeaturesString = specialFeatures.join(",");

    const [result] = await db.execute(
      `
        INSERT INTO film (title, description, release_year, language_id, original_language_id, rental_duration, rental_rate, length, replacement_cost, rating, special_features, last_update)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        title,
        description,
        releaseYear,
        languageId,
        originalLanguageId,
        rentalDuration,
        rentalRate,
        length,
        replacementCost,
        rating,
        specialFeaturesString,
        lastUpdate,
      ],
    );

    res
      .status(201)
      .json({ result: result, message: "Film Created Successfully" });
    console.log("Result: ", result);
  } catch (err) {
    res.status(500).json({ error: "Database Error" });
    console.error("Error: ", err);
  }
};

export const getFilmById = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query(
      `
        SELECT * FROM film
        WHERE film_id = ?
      `,
      [id],
    );
    if (result.length === 0) {
      return res.status(404).json({ error: "Film Not Found" });
    }

    res
      .status(200)
      .json({ result: result, message: "Film Retrieved Successfully" });
    console.log("Result: ", result);
  } catch (err) {
    res.status(500).json({ error: "Database Error" });
    console.error("Error: ", err);
  }
};

export const updateFilm = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      description,
      releaseYear,
      languageId,
      originalLanguageId,
      rentalDuration,
      rentalRate,
      length,
      replacementCost,
      rating,
      specialFeatures,
      lastUpdate,
    } = req.body;
    const specialFeaturesString = specialFeatures.join(",");

    const [result] = await db.execute(
      `
        UPDATE film
        SET title = ?, description = ?, release_year = ?, language_id = ?, original_language_id = ?, rental_duration = ?, rental_rate = ?, length = ?, replacement_cost = ?, rating = ?, special_features = ?, last_update = ?
        WHERE film_id = ?
      `,
      [
        title,
        description,
        releaseYear,
        languageId,
        originalLanguageId,
        rentalDuration,
        rentalRate,
        length,
        replacementCost,
        rating,
        specialFeaturesString,
        lastUpdate,
        id,
      ],
    );

    if (result.changedRows === 0) {
      const [result] = await db.query(
        `
          SELECT * FROM film
          WHERE film_id = ?
        `,
        [id],
      );

      if (result.length === 0) {
        return res.status(404).json({ error: "Film Not Found" });
      } else {
        return res
          .status(200)
          .json({ message: "No changes were made to this film." });
      }
    }

    res
      .status(200)
      .json({ result: result, message: "Film Updated Successfully" });
    console.log("Result: ", result);
  } catch (err) {
    res.status(500).json({ error: "Database Error" });
    console.error("Error: ", err);
  }
};

// Delete has an issue because foreign keys are deeply connected in sakila database.

// export const deleteFilm = async (req, res) => {
//   try {
//     const { id } = req.params;

//     await db.execute(
//       `
//         DELETE FROM film_actor
//         WHERE film_id = ?
//       `,
//       [id],
//     );

//     await db.execute(
//       `
//         DELETE FROM film_category
//         WHERE film_id = ?
//       `,
//       [id],
//     );

//     await db.execute(
//       `
//         DELETE FROM film_text
//         WHERE film_id = ?
//       `,
//       [id],
//     );

//     // await db.execute(
//     //   `
//     //     DELETE FROM rental
//     //     WHERE inventory_id = ?
//     //   `,
//     //   [id],
//     // );

//     // await db.execute(
//     //   `
//     //     DELETE FROM inventory
//     //     WHERE film_id = ?
//     //   `,
//     //   [id],
//     // );

//     const [result] = await db.execute(
//       `
//         DELETE FROM film
//         WHERE film_id = ?
//       `,
//       [id],
//     );
//     if (result.affectedRows === 0) {
//       return res.status(404).json({ error: "Film Not Found" });
//     }

//     res
//       .status(200)
//       .json({ result: result, message: "Film Deleted Successfully" });
//     console.log("Result: ", result);
//   } catch (err) {
//     res.status(500).json({ error: "Database Error" });
//     console.error("Error: ", err);
//   }
// };

export const getActorsByFilm = async (req, res) => {
  try {
    const { filmId } = req.params;

    const [result] = await db.query(
      `
        SELECT actor_id, CONCAT(first_name, " ", last_name) AS full_name, film_id, title
        FROM actor
        JOIN film_actor
        USING(actor_id)
        JOIN film
        USING(film_id)
        WHERE film_id = ?;
      `,

      [filmId],
    );
    if (result.length === 0) {
      return res.status(404).json({ error: "Actors Not Found" });
    }

    res
      .status(200)
      .json({ result: result, message: "Actors Retrieved Successfully" });
    console.log("Result: ", result);
  } catch (err) {
    res.status(500).json({ error: "Database Error" });
    console.error("Error: ", err);
  }
};
