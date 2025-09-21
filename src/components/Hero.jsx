import React from "react";
import Sidebar from "../components/Sidebar";
import ProductCard from "../components/ProductCard";

export default function Home() {
    const images = [
        "/img1.png",
        "/img2.png",
        "/img3.png",
        "/img4.png",
        "/img5.png",
        "/img6.png",
        
    ];

    const products = images.map((img, index) => ({
        image: img,
        title: `Nike Air Max 270 React ${index + 1}`,
        price: "299.43",
        originalPrice: "384.43",
        discount: "24%",
    }));

    return (
        <div className="flex flex-col md:flex-row min-h-screen">
            <Sidebar />

            <div className="w-full md:w-3/4 p-4 bg-gray-50">
                {/* Top Banner */}
                <div className="bg-blue-400 h-70 text-white  p-6 rounded-lg mb-6 relative flex flex-col md:flex-row items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Adidas Men Running Sneakers</h1>
                        <p className="text-sm">Performance and design. Taken right to the edge.</p>
                        <button className="mt-3 bg-white text-blue-500 px-4 py-1 rounded">SHOP NOW</button>
                    </div>
                    <img
                        src="/Sneakers3.png"
                        alt="Sneakers"
                        className="w-32 md:w-48 mt-4 md:mt-0"
                    />
                </div>

                {/* ✅ Fixed Filter Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between bg-white px-4 py-3 rounded-md shadow-sm mb-6 gap-3">
                    {/* Left: Items Count */}
                    <div className="text-sm text-gray-700">
                        13 Items
                    </div>

                    {/* Middle: Sort & Show Dropdowns */}
                    <div className="flex items-center flex-wrap gap-3 text-sm text-gray-700">
                        <label>Sort By</label>
                        <select className="border border-gray-300 px-2 py-1 rounded-md">
                            <option>Name</option>
                            <option>Price</option>
                            <option>Rating</option>
                        </select>

                        <label className="ml-2">Show</label>
                        <select className="border border-gray-300 px-2 py-1 rounded-md">
                            <option>12</option>
                            <option>24</option>
                        </select>
                    </div>

                    {/* Right: View Toggle Icons */}
                    <div className="flex items-center gap-2">
                        {/* Grid View */}
                        <button className="p-2 rounded hover:bg-gray-100 transition">
                            <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M3 3h4v4H3V3zm5 0h4v4H8V3zm5 0h4v4h-4V3zM3 8h4v4H3V8zm5 0h4v4H8V8zm5 0h4v4h-4V8zM3 13h4v4H3v-4zm5 0h4v4H8v-4zm5 0h4v4h-4v-4z" />
                            </svg>
                        </button>

                        {/* List View */}
                        <button className="p-2 rounded hover:bg-gray-100 transition">
                            <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M4 6h16M4 10h16M4 14h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {products.map((product, idx) => (
                        <ProductCard key={idx} {...product} />
                    ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-center mt-6 space-x-2">
                    {[1, 2, 3, 4, 5].map((page) => (
                        <button
                            key={page}
                            className={`px-3 py-1 rounded border ${page === 3 ? "bg-blue-500 text-white" : "bg-white text-black"
                                }`}
                        >
                            {page}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
