import React from "react";

export default function ProductCard({ image, title, price, originalPrice, discount }) {
    return (
        <div className="border p-4 rounded shadow hover:shadow-lg transition bg-white">
            <div className="relative">
                <img src={image} alt={title} className="w-full h-48 object-contain" />
                <span className="absolute top-2 left-2 bg-red-500 text-white px-2 text-xs rounded">
                    HOT
                </span>
            </div>
            <h3 className="mt-4 font-semibold">{title}</h3>
            <div className="flex items-center gap-2 mt-1">
                <span className="text-blue-600 font-bold">${price}</span>
                <span className="line-through text-gray-400 text-sm">${originalPrice}</span>
                <span className="text-red-500 text-sm">{discount} Off</span>
            </div>
            <div className="flex mt-2 text-yellow-400">⭐⭐⭐⭐⭐</div>
        </div>
    );
}
