import express from "express";
import { getTestData } from "../controllers/testRouter.js";

export const testRouter = express.Router();

testRouter.get("/", getTestData);
