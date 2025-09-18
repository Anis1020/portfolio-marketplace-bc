import { TOrder } from "./interface";
import { OrderModel } from "./schemaModel";

const createOrderIntoDB = async (payload: TOrder) => {
  const result = await OrderModel.create(payload);
  return result;
};
const getAllOrderIntoDB = async () => {
  const result = await OrderModel.find().populate("product");
  return result;
};

export const OrderService = {
  createOrderIntoDB,
  getAllOrderIntoDB,
};
