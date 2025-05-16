import Review from "../models/review";
import { Request, Response } from "express";
import Product from "../models/product";
import mongoose from "mongoose";

export const getLatestReviews = async (req: Request, res: Response): Promise<any> => {

  try {
     const reviewsc = await Product.find()
     console.log(reviewsc);
    console.log(Object.keys(mongoose.models))

    const reviews = await Review.find()
   
      .populate({
        path: "product",
        select: "name", 
      })
      .populate({
        path: "customer",
        select: "name", 
      })
      .sort({ createdAt: -1 }) 
      .limit(10); 
console.log(reviews);
    return reviews;
  } catch (error) {
    console.error("Error fetching latest reviews:", error);
    throw error;
  }
};
