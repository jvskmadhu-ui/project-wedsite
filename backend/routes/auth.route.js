import express from "express";
import { deleteuser } from "../controller/user.controller.js";
import { register, login, logout } from "../controller/auth.controller.js";
import { verifyToken } from "../middlewave/jwt.js";

const router = express.Router();

router.post("/register", register)
router.post("/login", login)
router.post("/logout", logout)

router.delete("/:id", verifyToken, deleteuser)

export default router;