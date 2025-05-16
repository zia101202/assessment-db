import { useEffect } from "react";

function TopReviews() {
  const fetchReviews = async () => {
    const res = await fetch("http://localhost:3000/api/topReviews");
    const data = await res.json();

console.log(data);
  };


  useEffect(()=>{
fetchReviews()
  },[])

  return <div></div>;
}

export default TopReviews;
