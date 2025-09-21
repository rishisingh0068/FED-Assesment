import React from "react";

export default function Footer() {
    return (
        <footer className="bg-[#add8e6] text-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* First Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-10 mb-12">
                    {/* Brand + Description */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                <img src="/Icon.png" alt="" />
                            </div>
                            <span className="font-bold text-lg">E-Comm</span>
                        </div>
                        <p className="text-sm leading-relaxed">
                            Lorem Ipsum is simply dummy text of the printing and typesetting
                            industry. Lorem Ipsum has been the industry’s standard dummy text
                            ever since the 1500s, when an unknown printer.
                        </p>
                    </div>

                    {/* Follow Us */}
                    <div>
                        <h5 className="font-semibold mb-3">Follow Us</h5>
                        <p className="text-sm mb-3">
                            Since the 1500s, when an unknown printer took a gallery of type
                            and scrambled.
                        </p>
                        <div className="flex gap-4 text-blue-600">
                            <a href="#" aria-label="Facebook">
                                <i className="fab fa-facebook-f"></i>
                            </a>
                            <a href="#" aria-label="Twitter">
                                <i className="fab fa-twitter"></i>
                            </a>
                        </div>
                    </div>

                    {/* Contact Us */}
                    <div>
                        <h5 className="font-semibold mb-3">Contact Us</h5>
                        <p className="text-sm">
                            E-Comm, 4578 <br />
                            Marmora Road, <br />
                            Glasgow D04 89GR
                        </p>
                    </div>
                </div>

                {/* Second Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    <div>
                        <h5 className="font-semibold mb-3">Information</h5>
                        <ul className="space-y-1 text-sm">
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Information</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms & Conditions</a></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-semibold mb-3">Service</h5>
                        <ul className="space-y-1 text-sm">
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Information</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms & Conditions</a></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-semibold mb-3">My Account</h5>
                        <ul className="space-y-1 text-sm">
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Information</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms & Conditions</a></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-semibold mb-3">Our Offers</h5>
                        <ul className="space-y-1 text-sm">
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Information</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms & Conditions</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Row */}
                <div className="border-t border-gray-300 pt-6 flex flex-col md:flex-row items-center justify-between">
                    <p className="text-xs text-gray-700">
                        © 2018 Ecommerce theme by www.bisenbaev.com
                    </p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <img src="/Amex.svg" alt="Amex" className="h-6" />
                        <img src="/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
                        <img src="/PayPal.svg" alt="Paypal" className="h-6" />
                        <img src="/Visa.svg" alt="Visa" className="h-6" />
                    </div>
                </div>
            </div>
        </footer>
    );
}
