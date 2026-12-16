import db from "../config/db.js";

const getBookStatistics = async (req, res, next) => {
  try {
    const [statistics] = await db.execute(
      `
        SELECT
          count(*) AS total_books,
          count(rating) AS rated_books,
          round(avg(rating), 1) AS average_rating,
          max(rating) AS highest_rating,
          min(rating) AS lowest_rating
        FROM books;
      `,
    );
    res.status(200).json(statistics[0]);
    console.log("stats: ", statistics[0]);
  } catch (err) {
    next(err);
  }
};

export default getBookStatistics;
