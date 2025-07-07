import React from 'react'
import { RxHamburgerMenu } from "react-icons/rx";
import { SiGmail } from "react-icons/si";
import { IoIosSearch } from "react-icons/io";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import { GoQuestion } from "react-icons/go";
import { IoSettingsOutline } from "react-icons/io5";
import { CgMenuGridO } from "react-icons/cg";


function Nav () {
  return (
    <nav className="flex items-center justify-between bg-white shadow px-4 py-2 sticky top-0 z-50">
      {/* Left: Logo and Menu */}
      <div className="flex items-center gap-4">
      <RxHamburgerMenu />
      <SiGmail />
        <h1 className="text-xl font-semibold text-gray-600">Gmail</h1>
      </div>

      {/* Center: Search Bar */}
      <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 w-full max-w-xl">
        <IoIosSearch />
        <input
          type="text"
          placeholder="Search mail"
          className="bg-transparent outline-none w-full"
        /> <HiOutlineAdjustmentsHorizontal />
      </div>

      {/* Right: Icons */}
      <div className="flex items-center gap-4 text-gray-600 text-xl">
        <GoQuestion />
        <IoSettingsOutline />
        <CgMenuGridO />
      </div>
    </nav>
  );
};

export default Nav;



