// Sidebar.jsx
import { useState } from "react";

export default function Sidebar() {
    const [priceRange, setPriceRange] = useState([13.99, 25.99]);

    return (
        <aside className="w-full md:w-64 p-3 space-y-6">
            {/* Hot Deals */}
            <div className="bg-gray-200 p-6 rounded-md">
                <h2 className="text-lg font-semibold mb-3">Hot Deals</h2>
                <ul className="space-y-2 text-sm">
                    <li className="flex justify-between">
                        <span>Nike</span> <span className="text-gray-400">2</span>
                    </li>
                    <li className="flex justify-between text-blue-500 font-medium">
                        <span>Airmax</span> <span>48</span>
                    </li>
                    <li className="flex justify-between">
                        <span>Nike</span> <span className="text-gray-400">14</span>
                    </li>
                    <li className="flex justify-between">
                        <span>Adidas</span> <span className="text-gray-400">15</span>
                    </li>
                    <li className="flex justify-between">
                        <span>Vans</span> <span className="text-gray-400">23</span>
                    </li>
                    <li className="flex justify-between">
                        <span>All Stars</span> <span className="text-gray-400">1</span>
                    </li>
                    <li className="flex justify-between">
                        <span>Adidas</span> <span className="text-gray-400">95</span>
                    </li>
                </ul>
            </div>

            {/* Prices */}
            <div className="bg-gray-200 p-6 rounded-md">
                <h2 className="text-lg font-semibold  mb-5">Prices</h2>
                <p className="text-sm mb-2">
                    Range: ${priceRange[0]} - ${priceRange[1]}
                </p>
                <input
                    type="range"
                    min="13.99"
                    max="25.99"
                    step="0.1"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([13.99, parseFloat(e.target.value)])}
                    className="w-full accent-blue-500"
                />
            </div>

            {/* Color */}
            <div className="bg-gray-200 p-6 rounded-md">
                <h2 className="text-lg font-semibold  mb-3">Color</h2>
                <div className="flex gap-3">
                    {["blue", "red", "black", "yellow", "pink", "gray"].map((color) => (
                        <button
                            key={color}
                            className={`w-6 h-6 rounded-full border-2 ${color === "blue" ? "border-blue-500" : "border-transparent"
                                }`}
                            style={{ backgroundColor: color }}
                        />
                    ))}
                </div>
            </div>

            {/* Brand */}
            <div className="bg-gray-200 p-8 rounded-md">
                <h2 className="text-lg font-semibold  mb-3">Brand</h2>
                <ul className="space-y-2 text-sm">
                    <li className="flex justify-between">
                        <span>Nike</span> <span className="text-gray-400">99</span>
                    </li>
                    <li className="flex justify-between text-blue-500 font-medium">
                        <span>Nike</span> <span>99</span>
                    </li>
                    <li className="flex justify-between">
                        <span>Adidas</span> <span className="text-gray-400">99</span>
                    </li>
                    <li className="flex justify-between">
                        <span>Siemens</span> <span className="text-gray-400">99</span>
                    </li>
                </ul>
            </div>

            {/* More Button */}
            <button className="w-full py-2 rounded-md bg-gray-200 font-medium hover:bg-gray-200">
                More
            </button>
        </aside>
    );
}
