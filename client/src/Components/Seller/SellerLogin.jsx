import React, { useEffect, useState,  } from 'react'
import { useAppContext } from '../../Context/AppContext'

import toast from "../../../node_modules/react-hot-toast/src/index";


const SellerLogin = () => {
  const {isSeller,setSeller,navigate,axios} = useAppContext();
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const onSubmitHandler=async (e)=>{

     try {
        
      e.preventDefault();
      const {data}=await axios.post('/api/seller/login',{email,password});
      if (data.success) {
        console.log("heloooooasdadsads");

        setSeller(true);
      }
      else{
        toast.error(data.message);
      }
      navigate("/seller")
     } catch (error) {
        toast.error(error.message);
      
     }
    
  }
  useEffect(()=>{
    
    if(isSeller){
        navigate("/seller")
    }
  },[isSeller])
    return (
        !isSeller && (
    <div>
      <form onSubmit={onSubmitHandler} className='flex min-h-screen'>
        <div  className='flex flex-col gap-5 m-auto items-start p-8 py-12 min-w-80 sm:min-w-88 rounded-lg shadow-xl border border-gray-200'>
            <p className='text-2xl font-medium m-auto'><span className='text-primary'>Seller</span> Login</p>
            <div className='w-full'>
                <p>Email</p>
                <input type="email" onChange={(e)=>(setEmail(e.target.value))} value={email} placeholder='Enter your email' required className='border border-gray-200 rounded w-full p-2 mt-1 outline-primary ' />
            </div>
            <div className='w-full'>
                <p>Password</p>
                <input type="password" onChange={(e)=>(setPassword(e.target.value))} value={password} required  placeholder='Enter your password' className='border border-gray-200 rounded w-full p-2 mt-1 outline-primary '  />
            </div>
            <button  className='bg-primary text-white w-full py-2 rounded-md cursor-pointer'>Login</button>
        </div>

      </form>
    </div>
  )
    )
}

export default SellerLogin

