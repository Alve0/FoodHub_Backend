import express, { type Application } from "express";
import cors from "cors";
import { mainRouter } from "./router/router";

import dotenv from "dotenv";

dotenv.config();

const app: Application = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1", mainRouter);

export { app };
