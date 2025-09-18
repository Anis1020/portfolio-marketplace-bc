import { model, Schema } from "mongoose";
import { TProduct } from "./interface";

const productSchema = new Schema<TProduct>(
  {
    productName: {
      type: String,
      required: true,
    },
    productImage: {
      type: String,
      required: true,
    },
    liveLink: {
      type: String,
      required: true,
    },
    clientLink: {
      type: String,
      required: true,
    },
    serverLink: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    productType: {
      type: String,
      required: true,
    },
    productPrice: {
      type: String,
      required: true,
    },
    productCategory: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const ProductModel = model<TProduct>("product", productSchema);
