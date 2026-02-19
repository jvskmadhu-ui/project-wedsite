import express from "express";
import { deletemassage, createmassage } from "../controller/massage.controller.js";
import { verifyToken } from "../middlewave/jwt.js";

const router = express.Router();
router.post("/createmassage", createmassage);
router.delete("/deletemassage", verifyToken, deletemassage);
export default router;    