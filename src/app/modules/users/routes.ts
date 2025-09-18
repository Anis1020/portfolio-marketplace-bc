import { Router } from "express";
import { UserController } from "./controller";

const router = Router();

router.post("/create-user", UserController.createUser);
router.get("/", UserController.getAllUser);
router.get("/:id", UserController.getSingleUser);
router.put("/:id", UserController.updateUser);
router.delete("/:id", UserController.deleteUser);

export const UserRoutes = router;
