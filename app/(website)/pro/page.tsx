'use client';

import { useRouter } from 'next/navigation';

export default function ProPage() {
  const router = useRouter();

  const products = [
    { id: 1, name: 'เสื้อยืดผู้ชาย Oversize', price: 259, image: '/Clothes.png' },
    { id: 2, name: 'รองเท้าวิ่ง Nike Air Zoom', price: 2990, image: '/Shoe.png' },
    { id: 3, name: 'กระเป๋าสะพายแฟชั่น', price: 490, image: '/Bag.png' },
    { id: 4, name: 'หูฟังไร้สาย Bluetooth', price: 890, image: '/ElectronicDevices.png' },
    { id: 5, name: 'ขนมสุนัข Pedigree', price: 120, image: '/Pet.png' },
    { id: 6, name: 'โทนเนอร์บำรุงผิว', price: 350, image: '/Cosmetics.png' },
    { id: 7, name: 'เครื่องชงกาแฟ', price: 1290, image: '/ElectricalAppliance.png' },
    { id: 8, name: 'ข้าวหอมมะลิ 5 กก.', price: 189, image: '/Food&Drink.png' },
  ];

  return (
    <div className="min-h-screen bg-purple-200 py-10 px-6 flex flex-col justify-between">
      {/* 🔹 Header */}
      <h1 className="text-2xl font-bold text-purple-700 mb-6 text-center">
        🛍️ สินค้าที่มีโปรโมชัน 🌟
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
