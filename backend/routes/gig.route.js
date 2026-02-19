import express from "express";
import { deletegig, fn } from "../controller/gig.controller.js";
import { verifyToken } from "../middlewave/jwt.js";

const router = express.Router();
router.post("/creategig", fn);
router.delete("/deletegig", verifyToken, deletegig);
export default router;