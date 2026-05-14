"use client";

import { useState, useRef } from "react";
import { PiPhoneCallFill } from "react-icons/pi";
import { HiChevronDown } from "react-icons/hi2";
import { HiMenu, HiX } from "react-icons/hi";

const solutionsMenu = [
  { label: "Service 1", href: "#" },
  { label: "Service 2", href: "#" },
  { label: "Service 3", href: "#" },
  { label: "Service 4", href: "#" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const closeTimer = useRef(null);

  return (
    <header
      className="w-full fixed top-0 left-0 z-50"
      style={{ paddingTop: "0.75vw", paddingBottom: "0.75vw", paddingLeft: "1vw", paddingRight: "1vw" }}
    >
      {/* ── Pill Nav container ── */}
      <nav
        className="w-[95%] mx-auto bg-white rounded-full flex items-center justify-between "
        style={{ paddingLeft: "1.5vw", paddingRight: "1.5vw", paddingTop: "1vw", paddingBottom: "1vw" }}
      >

        {/* ── Logo ── */}
        <a href="/" className="flex items-center shrink-0">
          <div
            className="relative flex items-center justify-center"
            style={{ height: "2.2vw", width: "auto", minHeight: "2rem" }}
          >
            <img
              src="/icons/CompanyLogo.png"
              alt="Mosfet Tech Solutions"
              className="h-full w-auto object-contain object-left"
            />
          </div>
        </a>

        {/* ── Desktop Nav Links ── */}
        <ul
          className="hidden md:flex items-center font-medium text-gray-700"
          style={{ gap: "2vw", fontSize: "1vw" }}
        >
          <li>
            <a href="#" className="hover:text-[#EE2F2E] transition-colors duration-200">
              About
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-[#EE2F2E] transition-colors duration-200">
              Products
            </a>
          </li>

          {/* ── Solutions dropdown ── */}
          <li
            className="relative"
            onMouseEnter={() => {
              if (closeTimer.current) clearTimeout(closeTimer.current);
              setSolutionsOpen(true);
            }}
            onMouseLeave={() => {
              closeTimer.current = setTimeout(() => setSolutionsOpen(false), 100);
            }}
          >
            <button
              className="flex items-center hover:text-[#EE2F2E] transition-colors duration-200 cursor-pointer"
              style={{ gap: "0.3vw" }}
            >
              Solutions
              <HiChevronDown
                className={`transition-transform duration-200 ${solutionsOpen ? "rotate-180" : ""}`}
                style={{ width: "1vw", height: "1vw" }}
              />
            </button>

            {/* Invisible bridge */}
            <div
              className="absolute top-full left-1/2 -translate-x-1/2"
              style={{ width: "12vw", height: "0.8vw" }}
            />

            {/* Dropdown panel */}
            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-200 ${
                solutionsOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
              style={{ marginTop: "0.8vw", width: "12vw" }}
            >
              {solutionsMenu.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-gray-700 hover:bg-red-50 hover:text-[#EE2F2E] transition-colors duration-150"
                  style={{
                    paddingLeft: "1.2vw",
                    paddingRight: "1.2vw",
                    paddingTop: "0.6vw",
                    paddingBottom: "0.6vw",
                    fontSize: "0.9vw",
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </li>

          <li>
            <a href="#" className="hover:text-[#EE2F2E] transition-colors duration-200">
              Blog
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-[#EE2F2E] transition-colors duration-200">
              Press
            </a>
          </li>
        </ul>

        {/* ── CTA + Hamburger ── */}
        <div className="flex items-center" style={{ gap: "0.8vw" }}>
          {/* Contact Us button — vw on desktop, rem fallback on mobile */}
          <a
            href="#"
            className="flex items-center bg-[#202020] hover:bg-[#EE2F2E] text-white font-semibold rounded-full transition-colors duration-200 whitespace-nowrap shadow-sm"
            style={{
              gap: "0.4vw",
              paddingLeft: "1.2vw",
              paddingRight: "1.2vw",
              paddingTop: "0.7vw",
              paddingBottom: "0.7vw",
              fontSize: "0.9vw",
            }}
          >
            <PiPhoneCallFill className="animate-pulse" style={{ width: "1vw", height: "1vw" }} />
            <span className="hidden sm:inline H_Medium ">Contact Us</span>
          </a>

          {/* Hamburger — mobile/tablet only, rem-based */}
          <button
            className="md:hidden p-2 rounded-full hover:bg-gray-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <HiX className="w-5 h-5 text-gray-700" />
            ) : (
              <HiMenu className="w-5 h-5 text-gray-700" />
            )}
          </button>
        </div>
      </nav>

      {/* ── Mobile Menu (rem-based) ── */}
      <div
        className={`md:hidden w-[95%] mx-auto mt-2 bg-white rounded-3xl shadow-lg overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col font-medium text-gray-700 gap-1"
          style={{ fontSize: "0.9375rem", paddingLeft: "1.5rem", paddingRight: "1.5rem", paddingTop: "1rem", paddingBottom: "1rem" }}
        >
          <li>
            <a
              href="#"
              className="block hover:text-[#EE2F2E] transition-colors duration-150"
              style={{ paddingTop: "0.625rem", paddingBottom: "0.625rem" }}
              onClick={() => setMobileOpen(false)}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#"
              className="block hover:text-[#EE2F2E] transition-colors duration-150"
              style={{ paddingTop: "0.625rem", paddingBottom: "0.625rem" }}
              onClick={() => setMobileOpen(false)}
            >
              Products
            </a>
          </li>

          {/* Solutions accordion */}
          <li>
            <button
              className="w-full flex items-center justify-between hover:text-[#EE2F2E] transition-colors duration-150"
              style={{ paddingTop: "0.625rem", paddingBottom: "0.625rem" }}
              onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
            >
              Solutions
              <HiChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  mobileSolutionsOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-200 ${
                mobileSolutionsOpen ? "max-h-60" : "max-h-0"
              }`}
            >
              <ul className="border-l-2 border-red-100 mb-2 flex flex-col gap-1"
                style={{ paddingLeft: "1rem" }}
              >
                {solutionsMenu.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="block text-gray-600 hover:text-[#EE2F2E] transition-colors duration-150"
                      style={{ paddingTop: "0.5rem", paddingBottom: "0.5rem", fontSize: "0.875rem" }}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>

          <li>
            <a
              href="#"
              className="block hover:text-[#EE2F2E] transition-colors duration-150"
              style={{ paddingTop: "0.625rem", paddingBottom: "0.625rem" }}
              onClick={() => setMobileOpen(false)}
            >
              Blog
            </a>
          </li>
          <li>
            <a
              href="#"
              className="block hover:text-[#EE2F2E] transition-colors duration-150"
              style={{ paddingTop: "0.625rem", paddingBottom: "0.625rem" }}
              onClick={() => setMobileOpen(false)}
            >
              Press
            </a>
          </li>

          {/* Mobile CTA */}
          <li style={{ paddingTop: "0.5rem", paddingBottom: "0.25rem" }}>
            <a
              href="#"
              className="flex items-center justify-center gap-2 bg-[#202020] hover:bg-[#EE2F2E] text-white font-semibold rounded-full transition-colors duration-200 w-full"
              style={{ fontSize: "0.875rem", paddingLeft: "1.25rem", paddingRight: "1.25rem", paddingTop: "0.75rem", paddingBottom: "0.75rem" }}
              onClick={() => setMobileOpen(false)}
            >
              <PiPhoneCallFill className="w-4 h-4" />
              Contact Us
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}