import { Types } from "mongoose";

export type TOrder = {
  // name: Types.ObjectId;
  // phone: Types.ObjectId;
  // address: Types.ObjectId;
  // productName: Types.ObjectId;
  // productPrice: Types.ObjectId;
  // productImage: Types.ObjectId;
  // productType: Types.ObjectId;
  // productCategory: Types.ObjectId;
  userName: string;
  userPhone: string;
  userEmail?: string;
  userAddress: string;
  product: Types.ObjectId;
  status: "pending" | "shipped" | "delivered" | "cancelled";
};
