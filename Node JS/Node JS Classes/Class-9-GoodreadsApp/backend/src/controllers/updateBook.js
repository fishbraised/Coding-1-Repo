import db from "../config/db.js";
import bookValidations from "../utils/bookValidations.js";

const updateBook = async (req, res) => {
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
    const { id } = req.params;

    const [result] = await db.execute(
      `
        UPDATE books
        SET
          title = ?,
          author_id = ?,
          rating = ?,
          ratings_count = ?,
          reviews_count = ?,
          description = ?,
          pages_count = ?,
          date_of_publication = ?,
          language = ?,
          price = ?,
          available_at = ?
        WHERE book_id = ?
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
        id,
      ],
    );

    if (result.changedRows === 0) {
      const [books] = await db.execute(
        `
          SELECT book_id
          FROM books
          WHERE book_id = ?
        `,
        [id],
      );

      if (books.length === 0) {
        return res.status(404).json({ message: "book not found" });
      } else {
        return res.status(404).json({
          message: "Update failed. Book information is same as original.",
        });
      }
    }
    res.json({ message: `book updated with id: ${id}` });
    console.log("result: ", result);
  } catch (err) {
    res.status(500).json({ error: "Database Error" });
    console.error("Error connecting to the database:", err);
  }
};

export default updateBook;
