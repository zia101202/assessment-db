import { useEffect, useState } from "react";

const OrderSummary = () => {

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/ordersSummary/6825edebb9ca05b4fe3fa7ac`,{
            method:"POST",
            
        });
        const data = await res.json();
      
      } catch (error) {
        console.error("Failed to fetch customer data:", error);
      }
    };

fetchCustomer()
  }, []);

  

//     useEffect(() => {
//     const fetchCustomer = async () => {
//       try {
//         const res = await fetch(`http://localhost:3000/api/reviews/recent`,{
//             method:"GET",
            
//         });
//         const data = await res.json();
      
//       } catch (error) {
//         console.error("Failed to fetch customer data:", error);
//       }
//     };

// fetchCustomer()
//   }, []);

  return (
    <div>
     
    </div>
  );
};

export default OrderSummary;
