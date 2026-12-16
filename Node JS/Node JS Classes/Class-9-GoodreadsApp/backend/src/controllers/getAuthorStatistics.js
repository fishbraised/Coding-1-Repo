import db from "../config/db.js";

const getAuthorStatistics = async (req, res, next) => {
  try {
    const [statistics] = await db.execute(
      `
        SELECT
          a.author_id,
          name,
          count(book_id) AS number_of_books,
          round(avg(rating), 1) AS average_rating,
          max(rating) AS max_rating
        FROM authors a
        LEFT JOIN books b
        ON a.author_id = b.author_id
        GROUP BY a.author_id
        ORDER BY number_of_books DESC;
      `,
    );
    res.status(200).json(statistics);
    console.log("author stats: ", statistics);
  } catch (err) {
    next(err);
  }
};

export default getAuthorStatistics;
