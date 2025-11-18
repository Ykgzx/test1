'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ShoppingPage() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([
    'เสื้อยืด',
    'รองเท้าวิ่ง',
    'กระเป๋าเป้',
    'นาฬิกาข้อมือ',
  ]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Mock database ของสินค้าทั้งหมด (สำหรับแนะนำ)
  const allProducts = [
    'เสื้อยืด oversize',
    'เสื้อยืด cotton',
    'เสื้อยืด graphic',
    'รองเท้าวิ่ง nike',
    'รองเท้าวิ่ง adidas',
    'รองเท้าแตะ',
    'กระเป๋าเป้สะพายหลัง',
    'กระเป๋าเป้ laptop',
    'นาฬิกาข้อมือดิจิทัล',
    'นาฬิกาข้อมือ analog',
    'หมวกแก๊ป',
    'ถุงเท้ากีฬา',
  ];

  const filteredSuggestions = allProducts.filter((product) =>
    product.toLowerCase().includes(query.trim().toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (text: string) => {
    setQuery(text);
    setShowDropdown(false);
    if (!searchHistory.includes(text)) {
      setSearchHistory((prev) => [text, ...prev.slice(0, 4)]);
    }
  };

  const handleDeleteHistory = (itemToDelete: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSearchHistory((prev) => prev.filter((item) => item !== itemToDelete));
  };

  const isShowingHistory = query.trim() === '';
  const displayList = isShowingHistory ? searchHistory : filteredSuggestions;

  // ✅ ส่วนของ Slide Banner (ใหม่)
  const banners = [
    '/banner1.jpg', // 👈 เปลี่ยนเป็น path ของภาพใน public/
    '/banner2.jpg',
    '/banner1.jpg',
    '/banner2.jpg',
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide ทุก 4 วินาที
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  return (
    <>
      <div className="min-h-screen bg-pink-300">
        {/* Header */}
        <div className="w-full h-24 bg-purple-400 flex justify-between items-center px-8">
          <img className="w-18 h-18 rounded-full" src="/shop.jpg" alt="Shop Logo" />

          {/* Search Bar */}
          <div className="flex justify-center items-center gap-10 relative" ref={dropdownRef}>
            <div className="relative w-64">
              <input
                type="text"
                placeholder="ค้นหาสินค้า..."
                className="w-full h-10 px-4 pr-10 rounded-full border border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300 shadow-sm"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowDropdown(true);
                }}
                onFocus={() => setShowDropdown(true)}
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-purple-600">
                🔍
              </div>

              {/* Dropdown */}
              {showDropdown && (
                <div className="absolute z-10 mt-2 w-full bg-white rounded-xl shadow-lg max-h-60 overflow-y-auto">
                  <div className="py-2">
                    <div className="px-4 py-2 text-sm font-semibold text-gray-500 border-b">
                      {isShowingHistory ? 'ประวัติการค้นหา' : 'คำแนะนำ'}
                    </div>

                    {displayList.length > 0 ? (
                      displayList.map((item, index) => (
                        <div
                          key={index}
                          className="px-4 py-3 hover:bg-purple-50 cursor-pointer transition-colors flex justify-between items-center"
                          onClick={() => handleSelect(item)}
                        >
                          <div className="flex items-center gap-2">
                            <span>🔍</span>
                            <span>{item}</span>
                          </div>
                          {isShowingHistory && (
                            <button
                              onClick={(e) => handleDeleteHistory(item, e)}
                              className="text-gray-400 hover:text-red-500 focus:outline-none"
                            >
                              🗑️
                            </button>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-gray-400 text-center">
                        {isShowingHistory ? 'ไม่มีประวัติการค้นหา' : 'ไม่พบผลการค้นหา'}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <img className="w-14 h-14 rounded-full" src="/cart.jpg" alt="Cart" />
          </div>
        </div>

        {/* 🔹 Sliding Banner (บน) */}
        <div className="w-full bg-black text-white py-2 overflow-hidden relative">
          <div className="whitespace-nowrap animate-slide text-center font-medium text-lg">
            🎉 Welcome! New customer get 40% off!!! 🎉
          </div>
        </div>

        {/* Main Content */}
        <div className="text-white py-4 flex flex-col justify-center items-center gap-4">
            <div></div>

          {/* 🔹 Slide Banner ด้านล่าง */}
            <div className="relative w-[50%] max-w-5xl overflow-hidden rounded-lg shadow-lg">
                {/* ภาพ */}
                <img
                src={banners[currentIndex]}
                alt={`Banner ${currentIndex + 1}`}
                className="w-full transition-all duration-700"
                />

                {/* ปุ่มก่อนหน้า / ถัดไป */}
                <button
                onClick={prevSlide}
                className="absolute top-1/2 left-3 -translate-y-1/2 bg-black bg-opacity-40 text-white p-2 rounded-full hover:bg-opacity-70 transition"
                >
                ‹
                </button>
                <button
                onClick={nextSlide}
                className="absolute top-1/2 right-3 -translate-y-1/2 bg-black bg-opacity-40 text-white p-2 rounded-full hover:bg-opacity-70 transition"
                >
                ›
                </button>

                {/* จุดแสดงสถานะ */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {banners.map((_, i) => (
                    <div
                    key={i}
                    className={`w-3 h-3 rounded-full ${
                        i === currentIndex ? 'bg-white' : 'bg-gray-400'
                    } transition`}
                    ></div>
                ))}
                </div>
            </div>
            <div className="flex justify-between items-center px-10 py-8">
                {/* Recommend */}
                <div
                    onClick={() => router.push('/rec')}
                    className="flex flex-col justify-center items-center cursor-pointer hover:scale-110 transition-transform"
                >
                    <img className="w-[30%] h-full rounded-full" src="/rec.png" alt="Recommend" />
                    <h1 className="font-bold text-white mt-1">Recommended✅</h1>
                </div>

                {/* Hot */}
                <div
                    onClick={() => router.push('/hot')}
                    className="flex flex-col justify-center items-center cursor-pointer hover:scale-110 transition-transform"
                >
                    <img className="w-[20%] h-full rounded-full" src="/hot.png" alt="Hot" />
                    <h1 className="font-bold text-white mt-1">Hot🔥</h1>
                </div>

                {/* Sale */}
                <div
                    onClick={() => router.push('/sell')}
                    className="flex flex-col justify-center items-center cursor-pointer hover:scale-110 transition-transform"
                >
                    <img className="w-[20%] h-full rounded-full" src="/sale.jpg" alt="Sale" />
                    <h1 className="font-bold text-white mt-1">Sale💸</h1>
                </div>

                {/* Promotion */}
                <div
                    onClick={() => router.push('/pro')}
                    className="flex flex-col justify-center items-center cursor-pointer hover:scale-110 transition-transform"
                >
                    <img className="w-[20%] h-full rounded-full" src="/pro.png" alt="Promotion" />
                    <h1 className="font-bold text-white mt-1">Promotion🌟</h1>
                </div>

                {/* Festival */}
                <div
                    onClick={() => router.push('/fes')}
                    className="flex flex-col justify-center items-center cursor-pointer hover:scale-110 transition-transform"
                >
                    <img className="w-[20%] h-full rounded-full" src="/fes.png" alt="Festival" />
                    <h1 className="font-bold text-white mt-1">Festival🎉</h1>
                </div>
            </div>
            <div className='w-full h-24 shadow-lg bg-purple-400 flex items-center pl-8'>
                Campainge
            </div>
        </div>
        <div className="flex flex-col text-white">
            {/* 🔹 Header */}
            <div className="w-full h-16 bg-blue-300 flex items-center pl-8 border border-blue-400 text-lg font-semibold">
                Category
            </div>

            {/* 🔹 Category Grid */}
            <div className="w-full bg-blue-300 py-6 grid grid-cols-4 gap-y-6 place-items-center">
                {/* แถวที่ 1 */}
                <div className="flex flex-col items-center">
                <img src="/Clothes.png" alt="Clothes" className="w-16 h-16 rounded-full object-cover mb-2 border border-white" />
                <h1 className="text-sm text-center">Clothes</h1>
                </div>
                <div className="flex flex-col items-center">
                <img src="/Shoe.png" alt="Shoe" className="w-16 h-16 rounded-full object-cover mb-2 border border-white" />
                <h1 className="text-sm text-center">Shoe</h1>
                </div>
                <div className="flex flex-col items-center">
                <img src="/Bag.png" alt="Bag" className="w-16 h-16 rounded-full object-cover mb-2 border border-white" />
                <h1 className="text-sm text-center">Bag</h1>
                </div>
                <div className="flex flex-col items-center">
                <img src="/ElectricalAppliance.png" alt="Electrical Appliance" className="w-16 h-16 rounded-full object-cover mb-2 border border-white" />
                <h1 className="text-sm text-center">Electrical Appliance</h1>
                </div>

                {/* แถวที่ 2 */}
                <div className="flex flex-col items-center">
                    <img src="/Pet.png" alt="Pet" className="w-16 h-16 rounded-full object-cover mb-2 border border-white" />
                    <h1 className="text-sm text-center">Pet</h1>
                </div>
                <div className="flex flex-col items-center">
                    <img src="/ElectronicDevices.png" alt="Electronic Devices" className="w-16 h-16 rounded-full object-cover mb-2 border border-white" />
                    <h1 className="text-sm text-center">Electronic Devices</h1>
                </div>
                <div className="flex flex-col items-center">
                    <img src="/Food&Drink.png" alt="Food & Drink" className="w-16 h-16 rounded-full object-cover mb-2 border border-white" />
                    <h1 className="text-sm text-center">Food & Drink</h1>
                </div>
                <div className="flex flex-col items-center">
                    <img src="/Cosmetics.png" alt="Cosmetics" className="w-16 h-16 rounded-full object-cover mb-2 border border-white" />
                    <h1 className="text-sm text-center">Cosmetics</h1>
                </div>
            </div>
        </div>
      </div>
    </>
  );
}
