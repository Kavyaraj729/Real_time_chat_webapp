import express from "express"
import { protectRoute } from "../middleware/auth.middleware.js";
import { login, logout, signup , update_profile , checkAuth} from "../controllers/auth.controller.js";
const router = express.Router();
router.post("/signup", signup);
router.post("/login", login);
router.post("/logout",logout);
router.put("/update-profile",protectRoute,update_profile);
router.get("/check",protectRoute,checkAuth);
export default router;
