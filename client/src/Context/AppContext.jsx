import React, {
  Children,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import toast from "./../../node_modules/react-hot-toast/src/index";
import axios from "axios";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();
  const [isUser, setUser] = useState(false);
  const [isSeller, setSeller] = useState(false);
  const [showUserLogin, setUserLogin] = useState(false);
  const [products, setProducts] = useState([]);
  const [cartItem, setCartItem] = useState({});
  const [searchQuery, setsearchQuery] = useState({});

  const fetchProduct = async () => {
    try {
      const { data } = await axios.get("/api/product/list");
      if (data.success) {
        setProducts(data.products);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  const fechSeller = async () => {
    try {
      const { data } = await axios.get("/api/seller/is-auth");
      if (data.success) {
        setSeller(data.success);
      } else {
        setSeller(false);
      }
    } catch (error) {}
  };

  const fechUser = async () => {
    try {
      const { data } = await axios.get("/api/user/is-auth");
      console.log(data.success);
      console.log(data.user);

      if (data.success) {
        setUser(data.user);
        setCartItem(data.user.cartItems);
      }
    } catch (error) {
      setUser(null);
    }
  };

  const addToCart = (itemId) => {
    let cartData = structuredClone(cartItem);
    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = 1;
    }
    setCartItem(cartData);
    toast.success("added to cart");
  };
  const updateCart = (itemId, quantity) => {
    let cartData = structuredClone(cartItem);
    cartData[itemId] = quantity;
    setCartItem(cartData);
    toast.success("update to cart");
  };
  const deleteCartItems = (itemId) => {
    let cartData = structuredClone(cartItem);
    if (cartData[itemId]) {
      cartData[itemId] -= 1;
      if (cartData[itemId] === 0) {
        delete cartData[itemId];
      }
    }
    toast.success("Removed from cart");
    setCartItem(cartData);
  };
  const totalCartCount = () => {
    let totalcount = 0;
    for (const item in cartItem) {
      totalcount += cartItem[item];
    }
    return totalcount;
  };
  const getCartAmount = () => {
    let totalAmount = 0;
    for (const i in cartItem) {
      let itemInfo = products.find((product) => product._id === i);
      if (cartItem[i] > 0) {
        totalAmount += itemInfo.offerPrice * cartItem[i];
      }
    }
    return Math.floor(totalAmount * 100) / 100;
  };
  const updateCartitems = async () => {
      try {
        
        const { data } = await axios.post('/api/cart/update',{ userId:isUser?._id,cartItem });
        if (!data.success) {
          toast.error(data.message);
        }
      } catch (error) {
        toast.error(error.message);
      }
    }

    
  useEffect(() => {
    fechUser();
    fechSeller();
    fetchProduct();
  }, []);
  useEffect(() => {
    if (isUser) {
      updateCartitems();
    }


  },[cartItem]);
  const value = {
    getCartAmount,
    totalCartCount,
    navigate,
    isUser,
    setUser,
    searchQuery,
    setsearchQuery,
    isSeller,
    setSeller,
    showUserLogin,
    setUserLogin,
    products,
    currency,
    addToCart,
    updateCart,
    deleteCartItems,
    cartItem,
    axios,
    fetchProduct,
    setCartItem,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};
