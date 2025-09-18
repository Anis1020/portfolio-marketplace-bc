import { Router } from "express";
import { OrderController } from "./controller";

const router = Router();
router.post("/create-order", OrderController.createOrder);

router.get("/", OrderController.getAllOrder);

export const OrderRoutes = router;
