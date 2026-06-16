import { useNavigate } from "react-router-dom";
const ProductCard = ({ product }) => {

  const navigate = useNavigate();
  return (
    <div className="group cursor-pointer" onClick={()=>navigate(`/collection/${product._id}`)}>
      {/* Product Image */}
      <div className="overflow-hidden rounded-lg bg-gray-100">
        <img
          src={product.image?.[0]}
          alt={product.name}
          className="w-full h-72 object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="pt-4">
        <h2 className="text-sm text-gray-700 line-clamp-2">
          {product.description}
        </h2>

        <p className="mt-2 text-lg font-semibold text-gray-900">
          ${product.price}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;