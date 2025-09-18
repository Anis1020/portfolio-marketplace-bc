import { OrderModel } from "../orders/schemaModel";
import { TUser } from "./interface";
import { UserModel } from "./schemaModel";

const createUserIntoDB = async (payload: TUser) => {
  const user = await UserModel.create(payload);

  return user;
};
const getAllUserFromDB = async () => {
  const result = await UserModel.find();
  return result;
};
const getSingleUserFromDB = async (id: string) => {
  const result = await UserModel.findById(id);
  return result;
};
const updateUserFromDB = async (id: string) => {
  const result = await UserModel.findByIdAndUpdate(id);
  return result;
};
const deleteUserFromDB = async (id: string) => {
  const result = await UserModel.findByIdAndDelete(id);
  return result;
};

export const UserServices = {
  createUserIntoDB,
  getAllUserFromDB,
  getSingleUserFromDB,
  updateUserFromDB,
  deleteUserFromDB,
};
