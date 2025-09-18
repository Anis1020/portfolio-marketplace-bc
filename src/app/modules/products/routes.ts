import { Router } from "express";
import { ProductController } from "./controller";

const router = Router();

router.post("/create-product", ProductController.createProduct);
router.get("/:id", ProductController.getSingleProduct);
router.put("/:id", ProductController.updateProduct);
router.delete("/:id", ProductController.deleteProduct);
router.get("/", ProductController.getAllProduct);

export const ProductRoutes = router;
