import { catchAsync } from "../../utils/catchAsync";
import { OrderService } from "./services";

const createOrder = catchAsync(async (req, res) => {
  const result = await OrderService.createOrderIntoDB(req.body);
  res.status(200).json({
    status: "success",
    message: "Order created successfully",
    data: result,
  });
});

const getAllOrder = catchAsync(async (req, res) => {
  const result = await OrderService.getAllOrderIntoDB();
  res.status(200).json({
    status: "success",
    message: "All orders retrieved successfully",
    data: result,
  });
});

export const OrderController = {
  createOrder,
  getAllOrder,
};
