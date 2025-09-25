import dotenv from "dotenv";
dotenv.config();
import express from "express";
import stepOne from "./router/router";
import { dbConfig } from "./config/db";
import cors from "cors";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/v1/", stepOne);

const port: number = 1124;

const server = app.listen(port, () => {
  dbConfig();
  console.log(`Server listening on port ${port}`);
});
