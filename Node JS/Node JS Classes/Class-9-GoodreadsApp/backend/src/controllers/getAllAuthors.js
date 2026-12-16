import db from "../config/db.js";

const getAllAuthors = async (req, res, next) => {
  try {
    const [authors] = await db.query(
      `SELECT * from authors ORDER BY author_id ASC`,
    );

    res.json(authors);
    console.log("authors retrieved: ", authors);
  } catch (err) {
    next(err);
  }
};

export default getAllAuthors;
