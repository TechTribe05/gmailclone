import React, { useState } from 'react';
import { RxHamburgerMenu } from "react-icons/rx";
import { SiGmail } from "react-icons/si";
import { IoIosSearch } from "react-icons/io";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import { GoQuestion } from "react-icons/go";
import { IoSettingsOutline } from "react-icons/io5";
import { CgMenuGridO } from "react-icons/cg";
import { FaUserCircle } from "react-icons/fa";
import gmailLogo from "../../assets/images/gmailimage.png";

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between bg-white shadow px-4 py-2 sticky top-0 z-50">
      {/* Left: Logo and Menu */}
      <div className="flex items-center gap-4">
        <RxHamburgerMenu />
        <img src={gmailLogo} alt="Gmail Logo" className="h-8 w-8" />
        <h1 className="text-xl font-semibold text-gray-600">Gmail</h1>
      </div>

      {/* Center: Search Bar */}
      <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 w-full max-w-xl">
        <IoIosSearch />
        <input
          type="text"
          placeholder="Search mail"
          className="bg-transparent outline-none w-full px-2"
        />
        <HiOutlineAdjustmentsHorizontal />
      </div>

      {/* Right: Icons + User Menu */}
      <div className="flex items-center gap-4 text-gray-600 text-xl relative">
        <GoQuestion />
        <IoSettingsOutline />
        <CgMenuGridO />

        {/* User Avatar */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="text-2xl">
          <FaUserCircle />
        </button>
      </div>
    </nav>
  );
}

export default Nav;
