import React from "react";
import { IoIosArrowDropdownCircle } from "react-icons/io";
const Header = () => {
  return (
    <div className="  flex w-full px-4 items-center justify-between  absolute z-10">
      {/* logo */}
      <img
        className="w-20"
        src="https://images.ctfassets.net/y2ske730sjqp/1aONibCke6niZhgPxuiilC/2c401b05a07288746ddf3bd3943fbc76/BrandAssets_Logos_01-Wordmark.jpg?w=940"
        alt="Netflix Logo"
      />
      {/* Left side button */}

      <div className="flex text-white ml-80 gap-4 ">
        <IoIosArrowDropdownCircle size={"24px"} />
        <h1>Harsh Netflix </h1>

        <div className="ml-4">
          <button className="bg-red-800 text-white px-4 py-2">Logout</button>
          <button className="bg-red-800 text-white px-4 py-2 ml-2">
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
