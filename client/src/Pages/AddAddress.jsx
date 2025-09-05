import { useEffect, useState } from "react";
import { assets } from "./../assets/assets";
import { useAppContext } from "../Context/AppContext";
import toast from "../../node_modules/react-hot-toast/src/index";

const InputField = ({ type, placeholder, name, handlechange, address }) => (
  <input
    className="w-full px-2 py-2 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-primary transition"
    type={type}
    placeholder={placeholder}
    onChange={handlechange}
    name={name}
    value={address[name]}
    required
  />
);

const AddAddress = () => {
  const {axios,navigate, isUser}=useAppContext();
  const [address, setaddress] = useState({
    firstName: "",
    lastName: "",
    email: isUser.email,
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });
  const handlechange = (e) => {
    const {name,value}=e.target;
    setaddress((prevaddress)=>({
      ...prevaddress,
      [name]:value,
    }))
  };
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const {data}=await axios.post('/api/address/add',{userId:isUser._id,address:address})
      
      if (data.success) {
        toast.success(data.message)
        navigate('/cart')
      }
      else{
        toast.error(data.message)

      }
    } catch (error) {
        toast.error(error.message)
      
    }
  };
  useEffect(()=>{
    if(!isUser){
      navigate('/cart')
    }
  },[isUser])
  return (
    <div className="mt-16 pb-16">
      <p className="text-2xl md:text-3xl text-gray-500">
        Add Shipping <span className="font-semibold text-primary">Address</span>
      </p>
      <div className="flex flex-col-reverse md:flex-row justify-between mt-10">
        <div className="max-w-md flex-1">
          <form onSubmit={onSubmitHandler} className="mt-6 space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <InputField
              handlechange={handlechange}
              address={address}
              type="text"
              placeholder="First name"
              name="firstName"
            /><InputField
              handlechange={handlechange}
              address={address}
              type="text"
              placeholder="Lastname"
              name="lastName"
            />
            </div>
            
            <InputField handlechange={handlechange} address={address} type="email" placeholder="email" name="email"/>
            <InputField handlechange={handlechange} address={address} type="text" placeholder="street" name="street"/>
            <div className="grid grid-cols-2 gap-4"><InputField handlechange={handlechange} address={address} type="text" placeholder="city" name="city"/><InputField handlechange={handlechange} address={address} type="text" placeholder="state" name="state"/></div>
            <div className="grid grid-cols-2 gap-4"><InputField handlechange={handlechange} address={address} type="number" placeholder="zipcode" name="zipcode"/><InputField handlechange={handlechange} address={address} type="text" placeholder="country" name="country"/></div>
            <InputField handlechange={handlechange} address={address} type="text" placeholder="phone no:" name="phone"/>
            <button className="w-full bg-primary mt-2 text-white py-3 hover:bg-primary-dull transition cursor-pointer uppercase">Save Address</button>
          </form>
        </div>
        <img
          className="mb-16 md:mr-16 md:mt-0"
          src={assets.add_address_iamge}
          alt="add address"
        />
      </div>
    </div>
  );
};

export default AddAddress;
