import React, { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { Login } from "../Login";
import { NavHandlers } from "./NavHandlers";
import { NavbarLinks } from "./NavbarLinks";

/* navbar component */
function Navbar() {
  const [nav, setNav] = useState(false);

  const handleClick = () => setNav(!nav);
  const handleClose = () => setNav(false);

  return (
    <div className="w-full sm:h-20 z-10 bg-[#04395e] fixed drop-shadow-lg">
      <div className="px-2 flex justify-between items-center w-full h-full">
        <NavbarLinks />
        <Login />
      </div>
      <NavHandlers nav={nav} handleClose={handleClose} />
    </div>
  );
}

export default Navbar;