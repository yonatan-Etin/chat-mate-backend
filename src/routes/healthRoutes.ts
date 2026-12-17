import { Router } from "express";

const healthRoute = Router();

healthRoute.get("/", (_req, res) => {
  res.json({ status: "ok" });
});

export default healthRoute;