import React, { useEffect, useState } from "react";
import { useAppContext } from "../Context/AppContext";
import Cardproduct from "../Components/Cardproduct";

const AllProduct = () => {
  const { products ,searchQuery} = useAppContext();
  const [filteredProduct,setfilteredProduct]=useState([]);
  useEffect(()=>{
    if (searchQuery.length>0) {
      setfilteredProduct(products.filter((product=>product.name.toLowerCase().includes(searchQuery.toLowerCase()))))
    }
    else{
      setfilteredProduct(products)
    }
  },[products,searchQuery])

  return (
    <div className="mt-10">
      <p className="text-black text-3xl font-medium mb-10">All Products</p>
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filteredProduct
          .filter((product) => product.inStock)
          .map((product, index) => (
            <Cardproduct key={index} product={product} />
          ))}
      </div>
    </div>
  );
};

export default AllProduct;
