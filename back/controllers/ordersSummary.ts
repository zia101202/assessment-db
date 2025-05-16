import Order from "../models/order";
import { Request, Response } from "express";


export const ordersSummary = async (req: Request, res: Response): Promise<any> => {
  try {

    const {id}=req.params
    console.log(id);


      // Fetch orders for the customer
    const orders = await Order.find({ customer: id })
     .populate( { path: 'products.product', model: 'Product' })
  
    const totalSpent = orders.reduce((acc, order) => acc + order.totalAmount, 0);
console.log(orders);
    res.json({
      totalSpent,
      
    });



  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to create user" });
  }
};