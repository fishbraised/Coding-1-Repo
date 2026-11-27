import db from "../config/db.js";
import bookValidations from "../utils/bookValidations.js";

const createBook = async (req, res) => {
  try {
    const {
      title,
      author_id,
      rating,
      ratings_count,
      reviews_count,
      description,
      pages_count,
      date_of_publication,
      language,
      price,
      available_at,
    } = req.body;

    const [result] = await db.execute(
      `
      INSERT INTO books (
        title,
        author_id,
        rating,
        ratings_count,
        reviews_count,
        description,
        pages_count,
        date_of_publication,
        language,
        price,
        available_at
      )
      VALUES (
        ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
      )
    `,
      [
        title,
        author_id,
        rating,
        ratings_count,
        reviews_count,
        description,
        pages_count,
        date_of_publication,
        language,
        price,
        available_at,
      ],
    );

    res.json({ message: `book created with id: ${result.insertId}` });
    console.log("result: ", result);
  } catch (err) {
    res.status(500).json({ error: "Database Error" });
    console.error("Error connecting to the database:", err);
  }
};

export default createBook;
