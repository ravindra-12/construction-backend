import { Router } from "express";
import { login, register } from "./auth.controller";
import { authenticate } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/role.middleware";

const router = Router();

router.post("/register", register);

router.post("/login", login);

router.get(
  "/admin-only",
  authenticate,
  authorize("SUPER_ADMIN"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Admin",
    });
  },
);

export default router;
