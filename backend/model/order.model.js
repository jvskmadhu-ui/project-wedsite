import mongoos from "mongoose";
import { use } from "react";
const orderSchema = new mongoos.Schema({
    gigId: {
        type: String,
        required: true,
    },
    img: {
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    sellerId: {
        type: String,
        required: true,
    },
    buyerId: {
        type: String,
        required: true,
    },
    isCompleted: {
        type: Boolean,
        default: false,
    },
    paymentid: {
        type: String,
        required: true,
    },

}, { timestamps: true });
const Order = mongoos.model("Order", orderSchema);
export default Order;