import db from "../config/db.js";

const deleteBook = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.execute(
      `
        DELETE FROM books WHERE book_id = ?
      `,
      [id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "book not found" });
    }

    res.json({ message: `book deleted with id: ${id}` });
    console.log("result: ", result);
  } catch (err) {
    res.status(500).json({ error: "Database Error" });
    console.error("Error connecting to the database:", err);
  }
};

export default deleteBook;
