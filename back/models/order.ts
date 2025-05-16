import { Schema, model, Document ,Types} from "mongoose";
import { scheduler } from "timers/promises";

interface orderTypes extends Document {
  customer: string;
  products: { product: Types.ObjectId; quantity: number }[];
  totalAmount: number;
  createdAt: Date;
}

const orderSchema = new Schema({
  customer: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  products: [
    {
      product: {
        type: Schema.Types.ObjectId,
        ref: "Product",
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
      },
    },
    
],
  totalAmount: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
default: Date.now,
    required: true,
  },
});

const Order = model<orderTypes>("Order", orderSchema);

export default Order;
