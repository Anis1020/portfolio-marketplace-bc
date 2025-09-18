"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductModel = void 0;
const mongoose_1 = require("mongoose");
const productSchema = new mongoose_1.Schema({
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
}, {
    timestamps: true,
});
exports.ProductModel = (0, mongoose_1.model)("product", productSchema);
