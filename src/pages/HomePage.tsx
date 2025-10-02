import React from "react";
import ProductCard from "../components/ProductCard";

const products = [
  { name: "ซันเดย์ช็อกโกแลต", price: 89, imageUrl: "https://via.placeholder.com/200" },
  { name: "ซันเดย์สตรอเบอร์รี่", price: 99, imageUrl: "https://via.placeholder.com/200" },
  { name: "ซันเดย์วานิลลา", price: 79, imageUrl: "https://via.placeholder.com/200" },
];

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-red-500 text-white text-center py-20">
        <h1 className="text-4xl font-bold">Swensens Clone</h1>
        <p className="mt-4 text-lg">ไอศกรีมสุดอร่อย ส่งตรงถึงบ้านคุณ 🍨</p>
        <button className="mt-6 px-6 py-2 bg-white text-red-600 rounded-lg font-semibold hover:bg-gray-200">
          ดูเมนูทั้งหมด
        </button>
      </section>

      {/* Product Section */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-6">เมนูแนะนำ</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p, index) => (
            <ProductCard
              key={index}
              name={p.name}
              price={p.price}
              imageUrl={p.imageUrl}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
