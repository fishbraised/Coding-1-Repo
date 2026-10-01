import express from "express";
import db from "../config/db.js";

const getBooks = async (req, res) => {
  try {
    const connection = await db.getConnection();
    res.send("connection: ", connection);

    connection.release();
  } catch (err) {
    console.error("Error connecting to the database:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export default getBooks;
