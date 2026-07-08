import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import apiRoutes from "./routes/index.js";
import { globalErrorHandler } from "./middlewares/error-handler.js";
import { notFoundHandler } from "./middlewares/not-found.js";

const app = express();

app.use(cors({ origin: env.corsOrigin, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(env.apiPrefix, apiRoutes);

app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;
