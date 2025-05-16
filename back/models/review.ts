import { Schema, model, Document, Types, models } from "mongoose";

interface ReviewTypes extends Document {
  product: Types.ObjectId;
  customer: Types.ObjectId;
  rating: number;
  comment: string;
  createdAt: Date;
}

const reviewSchema = new Schema<ReviewTypes>(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: "Product", // Make sure this matches the Product model name exactly
      required: true,
    },
    customer: {
      type: Schema.Types.ObjectId,
      ref: "User", // Make sure this matches the User model name exactly
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      required: true,
    },
  },
  {
    timestamps: false, // Avoid automatic createdAt and updatedAt if you want to control this manually
  }
);

// Register or reuse the Review model
const Review = models.Review || model<ReviewTypes>("Review", reviewSchema);

export default Review;
