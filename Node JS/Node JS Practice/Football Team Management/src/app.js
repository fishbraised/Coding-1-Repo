import express from "express";
import playersRouter from "./routes/playersRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/players", playersRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port:${PORT}`);
});
