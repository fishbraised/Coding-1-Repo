import db from "../config/db.js";

const getAllAuthors = async (req, res) => {
  try {
    const [authors] = await db.query(
      `SELECT * from authors ORDER BY author_id ASC`,
    );

    res.json(authors);
    console.log("authors retrieved: ", authors);
  } catch (err) {
    res.status(500).json({ error: "Database Error" });
    console.error("Error connecting to the database:", err);
  }
};

export default getAllAuthors;
