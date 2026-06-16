import express from "express";

import { create } from "./project.controller";

import { authenticate } from "../../middlewares/auth.middleware";

import { authorize } from "../../middlewares/role.middleware";

const router = express.Router();

router.post(
  "/",
  authenticate,
  authorize("SUPER_ADMIN", "ADMIN", "MANAGER"),
  create,
);

export default router;
