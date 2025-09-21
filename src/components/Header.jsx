import React from "react";

export default function Header() {
    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Left: Logo + Brand */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <img src="/Icon.png" alt="" />
                        <span className="text-lg font-bold">E-Comm</span>
                    </div>

                    {/* Center: Navigation */}
                    <nav className="hidden md:flex gap-12 text-sm font-medium flex-1 justify-center">
                        <a href="#" className="text-blue-600 font-semibold">
                            HOME
                        </a>
                        <a href="#" className="text-gray-800 hover:text-blue-600">
                            BAG
                        </a>
                        <a href="#" className="text-gray-800 hover:text-blue-600">
                            SNEAKERS
                        </a>
                        <a href="#" className="text-gray-800 hover:text-blue-600">
                            BELT
                        </a>
                        <a href="#" className="text-gray-800 hover:text-blue-600">
                            CONTACT
                        </a>
                    </nav>

                    {/* Right: Cart */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="2"
                            stroke="currentColor"
                            className="w-5 h-5"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m5-9v9m4-9v9m4-9l2 9"
                            />
                        </svg>
                        <span className="text-sm">Items</span>
                        <span className="text-sm font-medium">$0.00</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
