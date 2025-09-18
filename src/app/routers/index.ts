import { Router } from "express";
import { UserRoutes } from "../modules/users/routes";
import { ProductRoutes } from "../modules/products/routes";
import { OrderRoutes } from "../modules/orders/routes";

const router = Router();

const routesProvider = [
  {
    path: "/users",
    route: UserRoutes,
  },
  {
    path: "/products",
    route: ProductRoutes,
  },
  {
    path: "/orders",
    route: OrderRoutes,
  },
];
routesProvider.forEach((route) => router.use(route.path, route.route));
export default router;
