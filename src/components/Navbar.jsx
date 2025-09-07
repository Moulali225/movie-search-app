import React from "react";
import { SignedIn, SignedOut, UserButton, SignInButton } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-around items-center shadow-md">
      <div className="text-2xl font-bold cursor-pointer">
        🎬 MovieApp
      </div>

      <div className="flex items-center space-x-8">
        <SignedOut>
          <Link
            to="/"
            className="hover:text-yellow-400 cursor-pointer font-semibold"
          >
            Home
          </Link>

          <SignInButton mode="modal" redirectUrl="/dashboard">
            <button className="py-2 px-4 bg-white text-black rounded-lg hover:bg-gray-200">
              <Link to="/dashboard">Sign In</Link>
            </button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <Link
            to="/dashboard"
            className="hover:text-yellow-400 cursor-pointer font-semibold"
          >
            Dashboard
          </Link>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>
    </nav>
  );
};

export default Navbar;
