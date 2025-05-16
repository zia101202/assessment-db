// import { useAppDispatch,useAppSelector } from "./store/store";
// import  { setUser } from "./store/slices/user";
import TopReviews from "./components/TopReviews";
import OrderSummary from "./components/OrderSummary";
function App() {
//  const user= useAppSelector((state) => state.user);
//  const dispatch=useAppDispatch()

    // dispatch(setUser({name:"john",email:"john@gmail.com"}))


  // console.log(user);
  return (

 <OrderSummary/>
  );
}

export default App;
