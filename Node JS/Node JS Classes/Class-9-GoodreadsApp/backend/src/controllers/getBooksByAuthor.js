import db from "../config/db.js";

const getBooksByAuthor = async (req, res) => {
  try {
    const { authorId } = req.params;
    const [authorBooks] = await db.execute(
      `SELECT * FROM books WHERE author_id = ?`,
      [authorId],
    );

    console.log("authorBooks retrieved: ", authorBooks);
    res.json(authorBooks);
  } catch (err) {
    res.status(500).json({ error: "Database Error" });
    console.error("Error connecting to the database:", err);
  }
};

export default getBooksByAuthor;
