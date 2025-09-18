import { catchAsync } from "../../utils/catchAsync";
import { UserServices } from "./services";

const createUser = catchAsync(async (req, res) => {
  const result = await UserServices.createUserIntoDB(req.body);
  res.status(200).json({
    success: true,
    message: "User created successfully",
    data: result,
  });
});
const getAllUser = catchAsync(async (req, res) => {
  const result = await UserServices.getAllUserFromDB();
  res.status(200).json({
    success: true,
    message: "All User retrieved successfully",
    data: result,
  });
});

const getSingleUser = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await UserServices.getSingleUserFromDB(id);
  res.status(200).json({
    success: true,
    message: "Single User retrieved successfully",
    data: result,
  });
});
const updateUser = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await UserServices.updateUserFromDB(id);
  res.status(200).json({
    success: true,
    message: "Update User  successfully",
    data: result,
  });
});
const deleteUser = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await UserServices.deleteUserFromDB(id);
  res.status(200).json({
    success: true,
    message: "Delete User successfully",
    data: result,
  });
});
export const UserController = {
  createUser,
  getAllUser,
  getSingleUser,
  updateUser,
  deleteUser,
};
