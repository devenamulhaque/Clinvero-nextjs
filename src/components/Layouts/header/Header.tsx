'use client';
import React, { useEffect, useState } from 'react'
import BrandLogo from '../../icons/BrandLogo';
import Navigation from './Navigation';
import Link from 'next/link';

const Header: React.FC = () => {
  const headerRef = React.useRef<HTMLElement | null>(null);
  // ✅ Mobile menu state
  const [mobileOpen, setMobileOpen] = useState(false);

  // ✅ Update body padding
  const updateBodyPadding = () => {
    if (!headerRef.current) return;
    const height = headerRef.current.getBoundingClientRect().height;
    document.body.style.paddingTop = `${height}px`;
  };

  // ✅ Update on mount + resize
  useEffect(() => {
    updateBodyPadding();
    const handleResize = () => updateBodyPadding();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // ✅ Lock scroll on mobile menu
  useEffect(() => {
    const toggleLock = () => {
      if (mobileOpen && window.innerWidth <= 1024) {
        document.body.classList.add("overflow-hidden");
      } else {
        document.body.classList.remove("overflow-hidden");
      }
    };
    toggleLock(); 
    window.addEventListener("resize", toggleLock);

    return () => window.removeEventListener("resize", toggleLock);
  }, [mobileOpen]);
  
  return (
    <>
      <header 
        ref={headerRef}
        className="bg-white border-b border-card-border z-50 absolute top-0 left-0 w-full"
      >
        <div className="container">
          <div className="flex justify-between py-5 items-center">
            <div>
              <Link href="/">
                <BrandLogo className="fill-current text-gray-800 dark:text-white" />
              </Link>
            </div>

            <div>
              <Navigation 
                mobileOpen={mobileOpen} 
                setMobileOpen={setMobileOpen}
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="">
                <Link 
                  href="/contact" 
                  className="hidden sm:flex py-3 px-5 bg-primary rounded-full text-white font-semibold transition duration-400 hover:bg-black"
                >
                  Book Consultation
                </Link>
              </div>
              
              <div
                className="lg:hidden cursor-pointer relative w-[30px] h-[30px] flex items-center justify-center"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {/* Hamburger Icon */}
                <div className={mobileOpen ? "hidden" : "absolute"}>
                  <svg xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="#000000">
                    <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/>
                  </svg>
                </div>

                {/* Close Icon */}
                <div className={mobileOpen ? "absolute" : "hidden"}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="#000000" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-[30px] h-[30px] text-[#000000]">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

export default Header
