import db from "../config/db.js";

const getAllBooks = async (req, res) => {
  try {
    const [books] = await db.query(`SELECT * FROM books ORDER BY book_id ASC`);

    res.json(books);
    console.log("books retrieved: ", books);
  } catch (err) {
    res.status(500).json({ error: "Database Error" });
    console.error("Error connecting to the database:", err);
  }
};

export default getAllBooks;

// Syntax: db.query(sql, values)

// Syntax: db.execute(sql, values)

// When there are too many controllers, you can make several controllers here.
