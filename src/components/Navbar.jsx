import React from "react";
import { assets } from "../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";

const Navbar = () => {
  const { openSignIn } = useClerk();
  const { user } = useUser();

  const navigate = useNavigate();

  return (
    <div className="shadow-2xl py-4">
      <div className="container px-4 2xl:px-20 mx-auto flex justify-between items-center">
        <img
          onClick={() => navigate("/")}
          className="cursor-pointer"
          src={assets.logo}
          alt=""
        />
        {user ? (
          <div className="flex items-center gap-3">
            <Link
              to={"/applications"}
              className="p-2 border border-black rounded-xl bg-red-600 text-white hover:scale-105 duration-300"
            >
              Applied Jobs
            </Link>
            <p className="max-sm:hidden hover:scale-105 duration-300">
              Hi, {user.firstName + " " + user.lastName}
            </p>
            <UserButton />
          </div>
        ) : (
          <div className="flex gap-4 max-sm:text-xs">
            <button className="text-red-600 font-semibold cursor-pointer border-gray-600 border-2 p-2 rounded hover:bg-red-200">
              Admin Login
            </button>
            <button
              onClick={() => openSignIn()}
              className="bg-red-600 text-white px-6 sm:px-9 py-2 rounded font-semibold cursor-pointer hover:bg-red-800"
            >
              Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
