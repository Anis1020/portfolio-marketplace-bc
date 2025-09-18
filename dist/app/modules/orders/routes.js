"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderRoutes = void 0;
const express_1 = require("express");
const controller_1 = require("./controller");
const router = (0, express_1.Router)();
router.post("/create-order", controller_1.OrderController.createOrder);
router.get("/", controller_1.OrderController.getAllOrder);
exports.OrderRoutes = router;
