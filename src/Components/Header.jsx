import React from "react";
import logo from "../assets/logo.png";
function Header() {
  return (
    <div className='flex justify-between items-center'>
      <img className='w-40 ' src={logo}  alt="Logo" />
      <ul className='flex gap-4 md:gap-14  '>
        <li className='hover:font-bold cursor-pointer'>Home</li>
        <li className='hover:font-bold cursor-pointer'>About us</li>
        <li className='hover:font-bold cursor-pointer'>Contact Us</li>
      </ul>
      <button className="bg-red-600 rounded-full text-white px-4 py-2 mr-10">Subscribe</button>
    </div>
  );
}

export default Header;
