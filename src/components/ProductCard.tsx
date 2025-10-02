import React from "react";

interface ProductCardProps {
  name: string;
  price: number;
  imageUrl: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, price, imageUrl }) => {
  return (
    <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition">
      <img src={imageUrl} alt={name} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{name}</h3>
        <p className="text-gray-600">฿{price}</p>
        <button className="mt-3 w-full bg-red-600 text-white py-2 rounded hover:bg-red-700">
          สั่งเลย
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
