import React from "react";
import { useAppContext } from "../Context/AppContext";
import { useParams } from "react-router-dom";
import { categories } from "../assets/assets";
import Cardproduct from "../Components/Cardproduct";

const CategoryProducts = () => {
  const { products } = useAppContext();
  const { category } = useParams();
  const searchCategory = categories.find((item) => {
    return item.path.toLowerCase() === category;
  });
  const filteredProduct = products.filter((product) => {
    return product.category.toLowerCase() === category;
  });
  return (
    <div className="mt-15">
      {searchCategory && (
        <div>
          <p className="text-black text-3xl font-medium mb-10">
            {searchCategory.text.toUpperCase()}
          </p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredProduct.map((product, index) => (
              <Cardproduct key={index} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryProducts;
