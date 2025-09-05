import { useAppContext } from "../Context/AppContext";
import Cardproduct from "./Cardproduct";

const BestSellers = () => {
  const { products } = useAppContext();
  return (
    <div className="mt-16">
      <p className="text-black text-2xl font-medium">Best Sellers</p>
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {products
          .filter((product) => product.inStock)
          .slice(0, 5)
          .map((product, index) => (
            <Cardproduct key={index} product={product} />
          ))}
      </div>
    </div>
  );
};

export default BestSellers;
