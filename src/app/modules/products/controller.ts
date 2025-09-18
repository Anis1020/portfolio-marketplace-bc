import { catchAsync } from "../../utils/catchAsync";
import { ProductServices } from "./services";

const createProduct = catchAsync(async (req, res) => {
  const result = await ProductServices.createProductIntoDB(req.body);
  res.status(200).json({
    success: true,
    message: "Product created successfully",
    data: result,
  });
});
const getAllProduct = catchAsync(async (req, res) => {
  const result = await ProductServices.getAllProductFromDB();
  res.status(200).json({
    success: true,
    message: "All Product retrieved successfully",
    data: result,
  });
});

const getSingleProduct = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await ProductServices.getSingleProductFromDB(id);
  res.status(200).json({
    success: true,
    message: "Single Product retrieved successfully",
    data: result,
  });
});
const updateProduct = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await ProductServices.updateProductFromDB(id);
  res.status(200).json({
    success: true,
    message: "Update Product  successfully",
    data: result,
  });
});
const deleteProduct = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await ProductServices.deleteProductFromDB(id);
  res.status(200).json({
    success: true,
    message: "Delete Product successfully",
    data: result,
  });
});
export const ProductController = {
  createProduct,
  getAllProduct,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};
