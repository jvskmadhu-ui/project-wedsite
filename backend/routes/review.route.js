import express from "express";
import { createreview, deletereview } from "../controller/review.controller.js";
import { verifyToken } from "../middlewave/jwt.js";

const router = express.Router();
router.post("/createreview", createreview);
router.delete("/deletereview", verifyToken, deletereview);
export default router;
