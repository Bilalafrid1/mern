import express from "express";
import { signup } from "../controllers/authController.js";
import { auth } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login" , login);

router.get("/admin" , auth, authorizeRoles("admin"),(req,res,) => {
    res.json({msg: "Welcome, Admin"});
});

export default router;