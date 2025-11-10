import { Router } from "express";
import { registerController } from "../controllers/auth.js";
import { upload } from "../middlewares/multer.js";

const router = Router();

router.post("/register", 
    upload.fields([
        { name: "profile_picture", maxCount: 1 }, 
        { name: "cover_picture", maxCount: 1 }
    ]), 
    registerController );

export default router;
