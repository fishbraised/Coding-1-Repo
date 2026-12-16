import express from "express";

export const getAllMovies = (req, res) => {
  res.send("List of 100 movies: ...");
};

export const addNewMovie = (req, res, next) => {
  const testError = new Error("test error");
  next("lewis");
  res.send("New movie added: ...");
};
