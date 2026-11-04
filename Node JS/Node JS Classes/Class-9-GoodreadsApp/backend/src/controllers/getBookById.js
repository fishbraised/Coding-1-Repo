import db from "../config/db.js";

const getBookById = async (req, res) => {
  try {
    const { id } = req.params;
    const [books] = await db.execute(`SELECT * FROM books WHERE book_id = ?`, [
      id,
    ]);
    if (books.length === 0) {
      return res.status(404).json({ error: "Book Not Found" });
    }

    res.json(books[0]);
    console.log("books retrieved: ", books);
  } catch (err) {
    res.status(500).json({ error: "Database Error" });
    console.error("Error connecting to the database:", err);
  }
};

export default getBookById;
