import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { assets } from "./../assets/assets";
import { useAppContext } from "../Context/AppContext";
import toast from "../../node_modules/react-hot-toast/src/index";


const NavBar = () => {
  const [open, setOpen] = useState(false);
  const {
    isUser,
    setUser,
    totalCartCount,
    setUserLogin,
    navigate,
    searchQuery,
    setsearchQuery,
    axios
  } = useAppContext();
  


  const logout = async () => {
    try {
      const {data}=await axios.get('/api/user/logout');
      if (data.success) {
        toast.success(data.message)
        navigate('/');
        setUser(null)
      }
      else{
        toast.error(data.message)

      }
    } catch (error) {
        toast.error(error.message)
      
    }
  };
  useEffect(() => {
    if (searchQuery.length > 0) {
      navigate("/product");
    }
  }, [searchQuery]);


   
  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">
      <NavLink to="/" onClick={() => setOpen(false)}>
        <img className="h-9" src={assets.logo} alt="logo" />
      </NavLink>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/product">All product</NavLink>
        <NavLink to="/contact">Contact</NavLink>

        <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
          <input
            onChange={(e) => {
              setsearchQuery(e.target.value);
            }}
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            type="text"
            placeholder="Search products"
          />
          <img src={assets.search_icon} alt="search" className="w-4 h-4" />
        </div>

        <div className="relative cursor-pointer" onClick={()=>{
          navigate("/cart");
          scroll(0,0);
        }}>
          <img src={assets.cart_icon} alt="search" className="w-6 opacity-80" />

          <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full">
            {totalCartCount()}
          </button>
        </div>

        {!isUser ? (
          <button
            onClick={() => {
              setUserLogin(true);
            }}
            className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition text-white rounded-full"
          >
            Login
          </button>
        ) : (
          <div className="relative group">
            <img src={assets.profile_icon} className="w-10" alt="" />
            <ul className="hidden group-hover:block absolute bg-white shadow border border-gray-200 top-10 right-0 py-2.5 w-30 z-40 text-sm rounded-md">
              <li
                onClick={() => navigate("/order")}
                className="p-1.5 pl-3 cursor-pointer hover:bg-primary/10"
              >
                Order
              </li>
              <li
                onClick={logout}
                className="p-1.5 pl-3 cursor-pointer hover:bg-primary/10"
              >
                Logout
              </li>
            </ul>
          </div>
        )}
      </div>
      <div className="flex items-center gap-6 sm:hidden">
        <div className="relative cursor-pointer" onClick={()=>{
          navigate("/cart");
          scroll(0,0);
        }}>
          <img src={assets.cart_icon} alt="search" className="w-6 opacity-80" />

          <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full">
            {totalCartCount()}
          </button>
        </div>
        <button
          onClick={() => (open ? setOpen(false) : setOpen(true))}
          aria-label="Menu"
          className=""
        >
          <img src={assets.menu_icon} alt="" />
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          className={`${
            open ? "flex" : "hidden"
          } absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden z-99`}
        >
          <NavLink to={"/home"} onClick={() => setOpen(false)}>
            Home
          </NavLink>
          <NavLink to={"/product"} onClick={() => setOpen(false)}>
            All products
          </NavLink>

          {isUser && (
            <NavLink to={"/order"} onClick={() => setOpen(false)}>
              My orders
            </NavLink>
          )}
          <NavLink
            to={"/contact"}
            onClick={() => {
              setOpen(false);
            }}
          >
            Contact
          </NavLink>
          {!isUser ? (
            <button
              onClick={() => {
                setOpen(false);
                setUserLogin(true);
              }}
              className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm"
            >
              Login
            </button>
          ) : (
            <button
              onClick={logout}
              className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm"
            >
              signout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};
export default NavBar;
