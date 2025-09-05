import NavBar from "./Components/NavBar";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./Pages/Home";
import { Toaster } from "./../node_modules/react-hot-toast/src/components/toaster";
import Footer from "./Components/Footer";
import { useAppContext } from "./Context/AppContext";
import Loginpage from "./Components/Loginpage";
import AllProduct from "./Pages/AllProduct";
import CategoryProducts from "./Pages/CategoryProducts";
import ProductDescription from "./Pages/ProductDescription";
import Cart from "./Pages/Cart";
import AddAddress from "./Pages/AddAddress";
import MyOrders from "./Pages/MyOrders";
import SellerLogin from "./Components/Seller/SellerLogin";
import SellerLayout from "./Components/Seller/SellerLayout";
import AddProduct from "./Components/Seller/AddProduct";
import Productlist from "./Components/Seller/Productlist";
import Orders from "./Components/Seller/Orders";
import Loading from "./Components/Loading";

function App() {
  const isSellerPath = useLocation().pathname.includes("seller");
  const { showUserLogin, isSeller } = useAppContext();

  return (
    <>
      <div className="text-defult min-h-screen text-gray-700 bg-white">
        <Toaster />
        {showUserLogin ? <Loginpage /> : null}

        {isSellerPath ? null : <NavBar />}

        <div
          className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<AllProduct />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/add-address" element={<AddAddress />} />
            <Route path="/order" element={<MyOrders />} />
            <Route path="/loader" element={<Loading />} />
            <Route path="/product/:category" element={<CategoryProducts />} />
            <Route
              path="/product/:category/:id"
              element={<ProductDescription />}
            />

            <Route
              path="/seller"
              element={isSeller ? <SellerLayout /> : <SellerLogin />}
            >
              <Route index  element={isSeller?<AddProduct/>:null}/>
              <Route path='product-list' element={<Productlist/>}/>
              <Route path='orders' element={<Orders/>}/>
            </Route>
          </Routes>
        </div>
        {!isSellerPath && <Footer />}
      </div>
    </>
  );
}

export default App;
