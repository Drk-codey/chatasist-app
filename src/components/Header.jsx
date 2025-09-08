import React, { useState } from "react";
import { MessageCircle , Menu, ArrowRightCircle, X } from "lucide-react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  }

  return (
    <>
    <header className="flex justify-between items-center  bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 xl:px-0 py-4 w-full flex justify-between items-center">
        <div className="flex items-center space-x-1">
          {/* <img src={logo} alt="Chatasist Logo" className="h-8 w-8 border" /> */}
          <div className="bg-black rounded-lg p-1.5">
            <MessageCircle className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl ">Chatassist</span>
        </div>

        <nav className="hidden md:flex space-x-7 text-sm font-bold">
          <a href="\" className="hover:text-purple-600 transition-colors">Home</a>
          <a href="#about" className="hover:text-purple-600 transition-colors">About</a>
          <a href="#testimonial" className="hover:text-purple-600 transition-colors">Testimonial</a>
          <a href="#pricing" className="hover:text-purple-600 transition-colors">Pricing</a>
          <a href="#contact" className="hover:text-purple-600 transition-colors">Contact Us</a>
        </nav>

        <div className="flex items-center space-x-4">
          <a
            href="#"
            className="hidden md:flex items-center gap-1 bg-black text-white px-4 py-2 rounded-3xl text-sm font-medium hover:bg-purple-700"
          >
            Get 14 Days Free Trial
            <div>
                <ArrowRightCircle />
              </div>
          </a>
          <button className="md:hidden" onClick={toggleMobileMenu}>
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </div>
    </header>

    {/* Mobile Menu Overlay */}
    {isMobileMenuOpen && (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" onClick={toggleMobileMenu}></div>
    )}

    {/* Mobile Menu Slide-in */}
    <div className={`fixed top-0 right-0 h-full w-72 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out md:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="p-5 border-b flex justify-end">
        <button className="md:hidden" onClick={toggleMobileMenu}>
            <X className="w-6 h-6 text-gray-700" />           
          </button>
      </div>
      <nav className="flex flex-col items-center p-5 mt-10 space-y-16 text-sm font-bold">
        <a href="\" className="hover:text-purple-600 transition-colors" onClick={toggleMobileMenu}>Home</a>
        <a href="#about" className="hover:text-purple-600 transition-colors" onClick={toggleMobileMenu}>About</a>
        <a href="#testimonial" className="hover:text-purple-600 transition-colors" onClick={toggleMobileMenu}>Testimonial</a>
        <a href="#pricing" className="hover:text-purple-600 transition-colors" onClick={toggleMobileMenu}>Pricing</a>
        <a href="#contact" className="hover:text-purple-600 transition-colors" onClick={toggleMobileMenu}>Contact Us</a>
        <a
          href="#"
          className="flex items-center justify-center gap-1 bg-black text-white px-4 py-2 rounded-3xl text-sm font-medium hover:bg-purple-700 mt-4"
          onClick={toggleMobileMenu}
        >
          Get 14 Days Free Trial
          <ArrowRightCircle className="w-5 h-5" />
        </a>
      </nav>
    </div>
  </>
  );
}
