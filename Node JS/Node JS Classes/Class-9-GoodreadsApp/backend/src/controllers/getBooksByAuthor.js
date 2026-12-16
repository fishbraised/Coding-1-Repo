import db from "../config/db.js";

const getBooksByAuthor = async (req, res, next) => {
  try {
    const { authorId } = req.params;
    const [authorBooks] = await db.execute(
      `
        SELECT
          b.book_id,
          b.title,
          b.rating,
          b.ratings_count,
          b.reviews_count,
          b.description,
          b.pages_count,
          b.date_of_publication,
          b.language,
          b.price,
          b.available_at,
          a.author_id,
          a.name AS author_name
        FROM books b
        JOIN authors a
        ON a.author_id = b.author_id
        WHERE b.author_id = ?
        ORDER BY b.book_id ASC
      `,
      [authorId],
    );

    console.log("authorBooks retrieved: ", authorBooks);
    res.json(authorBooks);
  } catch (err) {
    next(err);
  }
};

export default getBooksByAuthor;
