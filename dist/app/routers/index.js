"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const routes_1 = require("../modules/users/routes");
const routes_2 = require("../modules/products/routes");
const routes_3 = require("../modules/orders/routes");
const router = (0, express_1.Router)();
const routesProvider = [
    {
        path: "/users",
        route: routes_1.UserRoutes,
    },
    {
        path: "/products",
        route: routes_2.ProductRoutes,
    },
    {
        path: "/orders",
        route: routes_3.OrderRoutes,
    },
];
routesProvider.forEach((route) => router.use(route.path, route.route));
exports.default = router;
