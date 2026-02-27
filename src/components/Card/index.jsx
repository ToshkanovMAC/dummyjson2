const Card = ({ product }) => {
  return (
    <div className="w-80 bg-white rounded-lg shadow-md overflow-hidden">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg truncate">{product.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center gap-2 mt-2">
          <span className="font-bold text-lg">{product.discountPercentage}% OFF</span>
          <span className="line-through text-gray-400">${product.price}</span>
          <span className="text-red-500 text-sm">
            -{product.discountPercentage.toFixed(1)}%
          </span>
        </div>
        <p className="text-sm text-yellow-500 mt-2">⭐ {product.rating}/5</p>
        <p className="text-xs text-green-600 mt-2">
          {product.availabilityStatus}
        </p>
      </div>
    </div>
  );
};

export default Card;
