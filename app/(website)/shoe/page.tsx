'use client';

import { useRouter } from 'next/navigation';

export default function ShoePage() {
  const router = useRouter();

  const products = [
    { id: 1, name: 'รองเท้าผ้าใบผู้ชาย/ผู้หญิง Freesize', price: 550, image: '/shoes.jpg' },
    { id: 2, name: 'รองเท้าผ้าใบผู้ชาย/ผู้หญิง Freesize', price: 790, image: '/shoes1.jpg' },
    { id: 3, name: 'รองเท้าคัทชูผู้ชาย Freesize', price: 1290, image: '/shoes2.png' },
    { id: 4, name: 'รองเท้าส้นสูงผู้หญิง Freesize', price: 1320, image: '/shoes3.jpg' },
    { id: 5, name: 'รองเท้าผ้าใบผู้ชาย/ผู้หญิง Freesize', price: 890, image: '/shoes4.png' },
    { id: 6, name: 'รองเท้าส้นสูงผู้หญิง Freesize', price: 1470, image: '/shoes5.png' },
    { id: 7, name: 'รองเท้าแตะผู้ชาย/ผู้หญิง Freesize', price: 109, image: '/shoes6.png' },
    { id: 8, name: 'รองเท้าแตะผู้ชาย/ผู้หญิง Freesize', price: 99, image: '/shoes7.png' },
  ];

  return (
    <div className="min-h-screen bg-blue-200 py-10 px-6 flex flex-col justify-between">
      {/* 🔹 Header */}
      <h1 className="text-2xl font-bold text-purple-700 mb-6 text-center">
        🛍️ Shoes 
      </h1>

      {/* 🔹 Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 place-items-center">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-3 w-[160px] cursor-pointer"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[140px] object-cover rounded-lg mb-2"
            />
            <h2 className="text-gray-800 text-sm font-semibold line-clamp-2 h-10">
              {product.name}
            </h2>
            <p className="text-pink-600 font-bold mt-1">฿{product.price}</p>
            <button className="mt-2 w-full bg-pink-500 hover:bg-pink-600 text-white rounded-lg py-1 text-sm font-medium transition">
              ใส่ตะกร้า 🛒
            </button>
          </div>
        ))}
      </div>

      {/* 🔹 Back Button */}
      <div className="flex justify-center mt-10">
        <button
          onClick={() => router.back()}
          className="bg-purple-500 text-white font-bold py-2 px-6 rounded-full hover:bg-purple-600 transition"
        >
          ⬅️ กลับ
        </button>
      </div>
    </div>
  );
}
