import express from "express";
import cors from "cors";
import "dotenv/config";
import interpretRoute from "./routes/interpret";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/interpret", interpretRoute);

app.get("/health", (_, res) => {
  res.send("ok");
});

app.listen(3001, () => {
  console.log("Backend running on http://localhost:3001");
});
