import db from "../config/db.js";

const deleteBook = async (req, res, next) => {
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
    next(err);
  }
};

export default deleteBook;
