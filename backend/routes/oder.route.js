import express from "express";
import { deleteoder, placeoder } from "../controller/oder.controller.js";
import { verifyToken } from "../middlewave/jwt.js";

const router = express.Router();

router.post("/placeoder", placeoder);
router.delete("/deleteoder", verifyToken, deleteoder);
