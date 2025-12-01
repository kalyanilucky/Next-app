"use client";
import { useEffect, useState } from "react";

export default function Header() {
  const [isWebsiteView, setIsWebsiteView] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsWebsiteView(window.innerWidth >= 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <header className="w-full bg-white fixed top-0 left-0 z-[999] shadow-sm h-[80px] flex items-center">
        <div
          className={`w-full px-8 relative ${isWebsiteView
            ? "flex items-center justify-between"
            : "flex items-center"
            }`}
        >
          {isWebsiteView ? (
            <>
              <div className="flex items-center space-x-8 font-cormorant font-black">
                <span className="text-[red] hover:text-blue-600 transition">
                  HOME
                </span>
                <span className="font-bold hover:text-blue-600 px-[30px] transition ">
                  LUXURY VILLAS AT SPECIAL PRICE
                </span>
                <span className="font-bold hover:text-blue-600 transition">
                  PROJECTS ▾
                </span>
              </div>
              <img
                src="/Logo.jpg"
                alt="Muppa Logo"
                className="h-[70px] object-contain absolute left-1/2 -translate-x-1/2 z-10"
              />
              <div className="flex items-center space-x-8">
                <span className="font-bold hover:text-blue-600 transition">
                  LIFE @ MELODY
                </span>
                <span className="font-bold hover:text-blue-600 px-[30px] transition">
                  BLOGS ▾
                </span>
                <span className="font-bold hover:text-blue-600 transition">
                  CONTACT US
                </span>
              </div>
            </>
          ) : (
            <>
              <img
                src="/Logo.jpg"
                alt="Muppa Logo"
                className="h-[60px] absolute left-1/2 -translate-x-1/2 z-10"
              />
              <button
                onClick={() => setMenuOpen(true)}
                className="text-3xl absolute right-5 top-1/2 -translate-y-1/2 z-[9999] ml-[600px]"
              >
                ☰
              </button>
            </>
          )}
        </div>
      </header>
      {!isWebsiteView && (
        <>
          <div
            className={`fixed top-0 left-0 w-full h-full bg-black/50 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0 pointer-events-none font-cormorant font-black"
              }`}
            onClick={() => setMenuOpen(false)}
          ></div>
          <div
            className={`fixed top-0 left-0 w-[150px] h-[580px]  bg-[#FFFFFF] shadow-xl p-6 transform transition-transform duration-300 z-[9999] ${menuOpen ? "translate-x-0" : "-translate-x-full"
              }`}
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="text-2xl absolute right-4 top-4 ml-[110px]"
            >
              ✖
            </button>
            <div className="pt-[40px] flex flex-col gap-[25px] text-[20px] font-semibold tracking-wide ">
              <span className="hover:text-blue-600">Home</span>
              <span className="hover:text-blue-600">About Us</span>
              <span className="hover:text-blue-600">Projects ▾</span>
              <span className="hover:text-blue-600">Life @ Melody</span>
              <span className="hover:text-blue-600">Royal Living @ Indraprastha</span>
              <span className="hover:text-blue-600">Blogs</span>
              <span className="hover:text-blue-600">Careers</span>
              <span className="hover:text-blue-600">Contact Us</span>
            </div>
          </div>
        </>
      )}
    </>
  );
}
