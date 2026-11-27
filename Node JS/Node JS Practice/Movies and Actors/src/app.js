import express from "express";
import filmsRouter from "./routes/filmsRouter.js";
import actorsRouter from "./routes/actorsRouter.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/films", filmsRouter);
app.use("/actors", actorsRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port:${PORT}...`);
});
