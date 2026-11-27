import express from "express";

export const getAllMovies = (req, res) => {
  res.send("List of 100 movies: ...");
};

export const addNewMovie = (req, res) => {
  res.send("New movie added: ...");
};
