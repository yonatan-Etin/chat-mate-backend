import express from "express";
import cors from "cors";
import { ALLOWED_ORIGIN, BASE_ROUTE } from "./utils/const.js";
import apiRoutes from "./index.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(cors({ origin: ALLOWED_ORIGIN }));

app.use(express.json());

app.use(BASE_ROUTE, apiRoutes);

app.use(errorHandler);

export default app;
