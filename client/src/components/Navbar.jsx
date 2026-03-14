import { useLogoutUserMutation } from "@/features/api/authApi";
import React, { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export const Navbar = () => {
  // const [user, setUser] = useState(true); // simulate logged-in user
  const {user} = useSelector(store => store?.auth);
  const role = "instructor";
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const navigate = useNavigate();
  const [logoutUser, {data, isSuccess}] = useLogoutUserMutation();

  // console.log(user);

    const logoutHandler = async () => {
      try {
        await logoutUser();
      } catch (error) {
        console.error("Logout error:", error);
        toast.error("Failed to logout. Please try again.");
      }
    }


   
  useEffect(() => {
    if(isSuccess) {
      toast.success(data.message || "Logged out successfully");
      navigate("/login");
    }},
     [isSuccess]
  );



  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="shadow bg-white w-full px-4 py-3 sticky z-40 md:py-4">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        {/* Logo */}
        <a href="/">
          <img
            src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/dummyLogo/prebuiltuiDummyLogo.svg"
            alt="Logo"
            className="h-8"
          />
        </a>

   

        {/* Right Section */}
        <div className="flex items-center gap-4 relative">
          {user ? (
            <div className="relative" ref={dropdownRef}>
              {/* Profile Pic */}
              <button
                onClick={() => setDropdownOpen(!isDropdownOpen)}
                className="w-10 h-10 rounded-full overflow-hidden border-2 border-indigo-600 hover:border-indigo-700 transition"
              >
                <img
                  src={user?.photoUrl || "https://i.pravatar.cc/40"}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </button>

              {/* Desktop Dropdown */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md border border-gray-200 z-50 hidden md:block">
                  {user?.role === "instructor" && (
                      <>
                       <a href="/admin/dashboard" className="block px-4 py-2 hover:bg-gray-100">Dashboard</a>
                      </>
                    )}
                  <a href="/my-learning" className="block px-4 py-2 hover:bg-gray-100">My Learning</a>
                  <a href="/profile" className="block px-4 py-2 hover:bg-gray-100">Edit Profile</a>
                  <button onClick={logoutHandler} className="w-full text-left px-4 py-2 hover:bg-gray-100">Logout</button>
                </div>
              )}
            </div>
          ) : (
            <>
              <a
                href="/login"
                className="hidden md:inline bg-indigo-600 text-white px-4 py-2 rounded-full hover:bg-indigo-700 transition"
              >
                Login
              </a>
              <a
                href="/login"
                className="hidden md:inline bg-gray-100 text-gray-900 px-4 py-2 rounded-full hover:bg-gray-200 transition"
              >
                Sign Up
              </a>
            </>
          )}

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Slide-in */}
      <div
        ref={mobileMenuRef}
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform z-50 ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <span className="font-medium text-gray-900">Menu</span>
          <button onClick={() => setMobileMenuOpen(false)} className="text-gray-700">
            ✕
          </button>
        </div>
        <nav className="flex flex-col mt-4 gap-2 px-4">
          {user ? (
            <>
            {user?.role === "instructor" && (
                      <>
                       <a href="/admin/dashboard" className="block px-2 py-2 hover:bg-gray-100 rounded">Dashboard</a>
                      </>
                    )}
              <a href="/my-learning" className="block px-2 py-2 hover:bg-gray-100 rounded">My Learning</a>
              <a href="/profile" className="block px-2 py-2 hover:bg-gray-100 rounded">Edit Profile</a>
              <button onClick={logoutHandler} className="block px-2 py-2 text-left hover:bg-gray-100 rounded">Logout</button>
            </>
          ) : (
            <>
              <a href="/login" className="block px-2 py-2 rounded hover:bg-gray-100">Login</a>
              <a href="/login" className="block px-2 py-2 rounded hover:bg-gray-100">Sign Up</a>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
