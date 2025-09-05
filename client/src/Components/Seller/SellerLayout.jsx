import React from "react";
import { assets } from "../../assets/assets";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAppContext } from "../../Context/AppContext";
import toast from "../../../node_modules/react-hot-toast/src/index";


const SellerLayout = () => {
  const { setSeller,axios,navigate } = useAppContext();
  const sidebarLinks = [
    { name: "Add Products", path: "/seller", icon: assets.add_icon },
    {
      name: "Product List",
      path: "product-list",
      icon: assets.product_list_icon,
    },
    { name: "Order", path: "orders", icon: assets.order_icon },
  ];

  const logout =async () => {
    try {
      const {data}=await axios.get('/api/seller/logout');
      if (data.success) {
        setSeller(false);
        toast.success(data.message);
        navigate('/');
      }
      else{
        toast.error(data.message)
      }
    } catch (error) {
        toast.error(error.message)
      
    }
  };
  return (
    <div>
      <div
        className="flex items-center justify-between px-4 md:px-8 
        border-b border-gray-300 py-3 bg-white "
      >
        <Link to={"/"}>
          <img className="h-9" src={assets.logo} alt="logo" />
        </Link>
        <div className="flex items-center gap-5 text-gray-500">
          <p>Hi! Admin</p>
          <button
            onClick={logout}
            className=" cursor-pointer border rounded-full text-sm px-4 py-1"
          >
            Logout
          </button>
        </div>
      </div>
    
      <div className="flex">
        <div className="md:w-64 w-16 border-r h-[90vh] text-base border-gray-300 pt-4 flex flex-col transition-all duration-300">
          {sidebarLinks.map((item) => {
            return < NavLink to={item.path} key={item.name} end={item.path==="/seller"}
             className={({isActive})=>`flex items-center py-3 gap-3 px-4 ${isActive?"border-r-4 md:border-r-[6px] border-primary text-primary bg-primary/10":"hover:bg-gray-100/90 border-white"}`}
            >
              <img src={item.icon} className="w-7 h-7" alt="" />
              <p className="md:block hidden text-center">{item.name}</p>
            </NavLink>;
          })}
        </div>
      <Outlet/>
      </div>
    </div>
  );
};

export default SellerLayout;
