import express from 'express';
import {getUserProfile, login, logout, register, updateProfile} from "../controllers/user.controller.js";
import isAuth from '../middlewares/isAuth.js';
import upload from '../utils/multer.js';

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/logout", logout)
router.get("/profile", isAuth, getUserProfile)
router.put("/profile/update", isAuth, upload.single("profilePhoto") ,updateProfile)

export default router;