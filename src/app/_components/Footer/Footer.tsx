import React from "react";
import logo from '../../../assets/imgs/logo.svg'
import Image from "next/image";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaSquareXTwitter } from "react-icons/fa6";


const Footer: React.FC = () => {
  const socialIcons: string[] = ["f", "t", "i", "y"];

  return (
    <div className="bg-[#101828] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 w-full">
        
        {/* Logo + Info */}
        <div className="col-span-1 lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-white text-black px-3 py-1 rounded font-bold">
                   <Image src={logo} alt='fresh-cart-logo'/>

            </span>
          </div>

          <p className="text-sm leading-relaxed mb-4">
            FreshCart is your one-stop destination for quality products.
            From fashion to electronics, we bring you the best brands at
            competitive prices with a seamless shopping experience.
          </p>

          <div className="space-y-2 text-sm">
            <p className="flex gap-2 mt-5"><FaPhoneAlt /> 
 +1 (800) 123-4567</p>
            <p className="flex gap-2 mt-5"><MdEmail />
 support@freshcart.com</p>
            <p className="flex gap-2"><FaLocationDot />
 123 Commerce Street, New York, NY 10001</p>
          </div>

          {/* Social */}
          <div className="flex gap-3 mt-4">
            {/* {socialIcons.map((icon: string, index: number) => (
              <div
                key={index}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[#13263d] hover:bg-[#1f3a5f] cursor-pointer"
              >
                {icon}
              </div>
            ))} */}
            <FaFacebookF className="text-3xl w-9 h-9 flex items-center justify-center rounded-full bg-blue-500 hover:bg-blue-700  px-4 py-2 cursor-pointer" />
<FaSquareXTwitter className="text-3xl w-9 h-9 flex items-center justify-center rounded-full text-amber-800 hover:text-green-500 cursor-pointer"/>
<FaInstagram className="text-3xl t w-9 h-9 flex items-center justify-center rounded-full bg-[#000000] hover:bg-[#09d134] cursor-pointer"/>

          </div>
        </div>

        {/* Shop */}
        <div>
          <h3 className="font-bold mb-4">Shop</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="hover:text-green-400">All Products</li>
            <li className="hover:text-green-400">Categories</li>
            <li className="hover:text-green-400">Brands</li>
            <li className="hover:text-green-400">Electronics</li>
            <li className="hover:text-green-400">Men's Fashion</li>
            <li className="hover:text-green-400">Women's Fashion</li>
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className=" font-bold mb-4">Account</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="hover:text-green-400">My Account</li>
            <li className="hover:text-green-400">Order History</li>
            <li className="hover:text-green-400">Wishlist</li>
            <li className="hover:text-green-400">Shopping Cart</li>
            <li className="hover:text-green-400">Sign In</li>
            <li className="hover:text-green-400">Create Account</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className=" font-bold mb-4">Support</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="hover:text-green-400">Contact Us</li>
            <li className="hover:text-green-400">Help Center</li>
            <li className="hover:text-green-400">Shipping Info</li>
            <li className="hover:text-green-400">Returns & Refunds</li>
            <li className="hover:text-green-400">Track Order</li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className=" font-bold mb-4">Legal</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="hover:text-green-400">Privacy Policy</li>
            <li className="hover:text-green-400">Terms of Service</li>
            <li className="hover:text-green-400">Cookie Policy</li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 py-4 px-6 flex flex-col md:flex-row justify-between items-center text-sm">
        <p>© 2026 FreshCart. All rights reserved.</p>

        
      </div>
    </div>
  );
};

export default Footer;