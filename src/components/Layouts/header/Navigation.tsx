"use client";
import React, { useState, useEffect } from "react";
import clsx from "clsx";
import Link from "next/link";
import { menuData } from "@/data/menuData";
import type { MenuItem } from "@/types/menu";
import { motion, AnimatePresence } from "framer-motion";

type NavigationProps = {
  className?: string;
  compact?: boolean;
  mobileOpen?: boolean;
  setMobileOpen?: (v: boolean) => void;
};

const Navigation: React.FC<NavigationProps> = ({
  className,
  compact = false,
  mobileOpen = false,
  setMobileOpen,
}) => {
  // ✅ Track open dropdown only on mobile
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    if (typeof window !== "undefined" && window.innerWidth > 1024) return;
    setOpenIndex(openIndex === index ? null : index);
  };

  // Close menu when mobile menu closes
  useEffect(() => {
    if (!mobileOpen) {
      setOpenIndex(null);
    }
  }, [mobileOpen]);

  return (
    <ul
      id="menuList"
      className={clsx(
        "menuList flex lg:flex items-center fixed lg:static top-[74px] sm:top-[80px] left-0 h-[calc(100vh-80px)] lg:h-auto w-full lg:w-auto bg-white lg:bg-transparent shadow-lg lg:shadow-none flex-col lg:flex-row z-50 transform transition-transform duration-500 ease-in-out",
        mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        "overflow-y-auto overflow-x-hidden lg:overflow-visible border-0",
        className
      )}
    >
      {menuData.map((item: MenuItem, index: number) => (
        <NavItem
          key={index}
          item={item}
          index={index}
          openIndex={openIndex}
          toggle={toggle}
          setMobileOpen={setMobileOpen}
        />
      ))}

      {/* Mobile Book Consultation */}
      <div className="flex items-start justify-start sm:hidden w-full">
        <Link 
          href="/contact" 
          className="flex sm:hidden py-3 px-5 bg-primary rounded-full text-white font-semibold transition duration-400 hover:bg-black w-fit !ml-4 mt-5 mb-8"
          onClick={() => setMobileOpen?.(false)}
        >
          Book Consultation
        </Link>
      </div>
    </ul>
  );
};

export default Navigation;

type NavItemProps = {
  item: MenuItem;
  index: number;
  openIndex: number | null;
  toggle: (i: number) => void;
  setMobileOpen?: (v: boolean) => void;
};

function NavItem({
  item,
  index,
  openIndex,
  toggle,
  setMobileOpen,
}: NavItemProps) {
  const [isDesktop, setIsDesktop] = React.useState(false);
  
  React.useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth > 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const isOpen = openIndex === index;
  const hasSubmenu = item.type === "submenu";
  const isMega = item.type === "mega";
  const closeMobile = () => setMobileOpen?.(false);

  return (
    <li className={clsx(
      "w-full lg:w-auto lg:px-0",
      hasSubmenu && "dropdown-menu relative group z-10 transition-all duration-500"
    )}>
      {/* ✅ Parent item */}
      {hasSubmenu || isMega ? (
        <span
          id="dropdown-menu-trigger"
          className="cursor-pointer flex gap-2 items-center text-text-secondary font-secondary text-base font-normal hover:bg-primary lg:hover:bg-text-primary hover:text-white lg:hover:text-title px-5 py-4 lg:py-3 lg:rounded-3xl transition duration-500"
          onClick={() => toggle(index)}
        >
          {item.title}
          <svg
            id="dropdown-menu-icon"
            className={clsx(
              "transition-transform duration-500",
              isOpen && "rotate-180"
            )}
            width="11"
            height="6"
            viewBox="0 0 11 6"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.75 0.75L5.25 5.25L9.75 0.75"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      ) : (
        <Link
          href={item.link}
          onClick={closeMobile}
          className="block text-text-secondary font-secondary text-base font-normal hover:bg-primary lg:hover:bg-text-primary hover:text-white lg:hover:text-title px-5 py-4 lg:py-3 lg:rounded-3xl transition duration-400"
        >
          {item.title}
        </Link>
      )}

      {/* ✅ Submenu */}
      {hasSubmenu && item.items && (
        <>
          {/* Desktop: Always render, use CSS for hover */}
          {isDesktop && (
            <ul
              id="dropdown-menu-list"
              className={clsx(
                "lg:absolute relative lg:left-0 w-full lg:w-[212px] rounded-xl shadow-lg",
                "overflow-hidden lg:overflow-visible transition-all duration-300 ease-in-out lg:bg-white !pb-5 lg:!pb-2",
                "lg:opacity-0 lg:max-h-none lg:h-auto lg:scale-95 lg:translate-y-[-10px] lg:pointer-events-none",
                "lg:group-hover:opacity-100 lg:group-hover:scale-100 lg:group-hover:translate-y-0 lg:group-hover:pointer-events-auto lg:z-50"
              )}
            >
              {item.items.map((sub, i) => (
                <li
                  key={i}
                  className="w-full lg:w-auto lg:ml-0 pl-6 md:pl-10 lg:pl-2 pr-8 md:pr-20 lg:pr-2"
                >
                  <Link
                    href={sub.link}
                    onClick={closeMobile}
                    className="block px-4 py-2 text-text-secondary hover:text-title hover:bg-text-primary rounded-xl font-normal"
                  >
                    {sub.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          
          {/* Mobile: Conditional rendering with animation */}
          {!isDesktop && (
            <AnimatePresence>
              {isOpen && (
                <motion.ul
                  id="dropdown-menu-list"
                  initial={{ 
                    opacity: 0, 
                    maxHeight: 0,
                  }}
                  animate={{ 
                    opacity: 1, 
                    maxHeight: "1000px",
                  }}
                  exit={{ 
                    opacity: 0, 
                    maxHeight: 0,
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className={clsx(
                    "relative w-full rounded-xl shadow-lg",
                    "overflow-hidden transition-all duration-300 ease-in-out bg-white !pb-5"
                  )}
                >
                  {item.items.map((sub, i) => (
                    <li
                      key={i}
                      className="w-full pl-6 md:pl-10 pr-8 md:pr-20"
                    >
                      <Link
                        href={sub.link}
                        onClick={closeMobile}
                        className="block px-4 py-2 hover:bg-text-primary rounded-xl font-normal text-text-secondary hover:text-title"
                      >
                        {sub.title}
                      </Link>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          )}
        </>
      )}

      {/* ✅ Mega Menu */}
      {isMega && item.columns && (
        <>
          {/* Desktop: Always render, use CSS for hover */}
          {isDesktop && (
            <div className="mega-menu overflow-hidden lg:absolute lg:top-full lg:left-1/2 lg:-translate-x-1/2 lg:bg-white lg:dark:bg-[#1D2335] lg:max-w-[716px] lg:flex lg:items-start lg:justify-between lg:p-8 lg:w-screen lg:opacity-0 lg:invisible lg:group-hover:opacity-100 lg:group-hover:visible lg:transition-all lg:duration-300">
              {item.columns.map((col, colIndex) => (
                <div className="megamenu-item" key={colIndex}>
                  <ul>
                    {col.map((inner, idx) => (
                      <li key={idx}>
                        <Link
                          href={inner.link}
                          onClick={closeMobile}
                          className="block px-4 py-2 hover:bg-text-primary rounded-xl font-semibold"
                        >
                          {inner.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
          
          {/* Mobile: Conditional rendering with animation */}
          {!isDesktop && (
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="mega-menu overflow-hidden"
                >
                  {item.columns.map((col, colIndex) => (
                    <div className="megamenu-item" key={colIndex}>
                      <ul>
                        {col.map((inner, idx) => (
                          <li key={idx}>
                            <Link
                              href={inner.link}
                              onClick={closeMobile}
                              className="block px-4 py-2 hover:bg-text-primary rounded-xl font-semibold"
                            >
                              {inner.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </>
      )}
    </li>
  );
}
