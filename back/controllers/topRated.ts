import Review from "../models/review";
import { Request, Response } from "express";


export const topReviews = async (req: Request, res: Response): Promise<any> => {
  try {
  const topProducts = await Review.aggregate([
      {
        $group: {
          _id: "$product",
          averageRating: { $avg: "$rating" },
          reviewCount: { $sum: 1 }
        }
      },
      {
        $sort: { averageRating: -1, reviewCount: -1 }
      },
      {
        $limit: 5
      },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "productDetails"
        }
      },
      {
        $unwind: "$productDetails"
      },
      {
        $project: {
          _id: 0,
          productId: "$_id",
          averageRating: 1,
          reviewCount: 1,
          productName: "$productDetails.name",
          productPrice: "$productDetails.price"
        }
      }
    ]);


res.json(topProducts);

  } catch (error) {
    res.status(500).json({ error: "Failed to create user" });
  }
};