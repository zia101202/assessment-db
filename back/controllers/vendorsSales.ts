import Product from "../models/product";
import { Request, Response } from "express";
import { PipelineStage } from "mongoose";
import Order from "../models/order";
export const vendorsSales = async (req: Request, res: Response): Promise<any> => {
  try {



//total products
    const pipelines: PipelineStage[] = [
      {
        $lookup: {
          from: "users",
          localField: "vendor",
          foreignField: "_id",
          as: "vendor"
        }
      },
      {
        $unwind: "$vendor"
      },
      {
        $group: {
          _id: "$vendor._id",
          vendorName: { $first: "$vendor.name" },
          vendorEmail: { $first: "$vendor.email" },
          productNames: { $push: "$name" }
        }
      },
      {
        $sort: { vendorName: 1 }
      }
    ];














    const pipeline: PipelineStage[] = [
    
      {
        $lookup: {
          from: "products",         
          localField: "products.product", 
          foreignField: "_id", 
          as: "productDetails"
        }
      },
      
      { $unwind: "$productDetails" },
      
    
      {
        $lookup: {
          from: "users",          
          localField: "productDetails.vendor", 
          foreignField: "_id", 
          as: "vendorDetails"
        }
      },
      { $unwind: "$vendorDetails" },

    
      {
        $group: {
          _id: "$vendorDetails._id",
          vendorName: { $first: "$vendorDetails.name" },
          vendorEmail: { $first: "$vendorDetails.email" },
          totalQuantity: { $sum: "$products.quantity" },
          totalRevenue: { $sum: "$totalAmount" }
        }
      },

   
      {
        $sort: { vendorName: 1 }
      }
    ];

 console.log("hello");
    const results = await Order.aggregate(pipeline);
   console.log(results);
    res.json(results);

  } catch (error) {
    console.error(error); // Better error logging
    res.status(500).json({ error: "Failed to fetch vendor sales" });
  }
};
